import { describe, it, expect, afterEach } from "vitest";
import { mkdtempSync, writeFileSync, rmSync, mkdirSync, truncateSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { executeTool } from "../src/tools/registry.js";
import { createSession } from "../src/session.js";
import { Masker } from "../src/masking/masker.js";
import { maskPatterns } from "../src/masking/patterns.js";
import { maskClaims } from "../src/masking/shapes.js";
import { MAX_ARTIFACT_BYTES } from "../src/artifacts/files.js";

const dirs: string[] = [];
function tmp(): string {
  const d = mkdtempSync(join(tmpdir(), "sso-fw-"));
  dirs.push(d);
  return d;
}
afterEach(() => {
  while (dirs.length) rmSync(dirs.pop()!, { recursive: true, force: true });
});

const NSDECL =
  'xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"';
function samlXml(opts: { dest?: string; issuer?: string; attrs?: string; authn?: string } = {}): string {
  const issuer = opts.issuer ?? "https://idp.example.com";
  return `<samlp:Response ${NSDECL} Destination="${opts.dest ?? "https://app.example.com/acs"}"><saml:Issuer>${issuer}</saml:Issuer><saml:Assertion><saml:Issuer>${issuer}</saml:Issuer><saml:Subject><saml:NameID>jdoe</saml:NameID></saml:Subject>${opts.authn ?? ""}<saml:AttributeStatement>${opts.attrs ?? ""}</saml:AttributeStatement></saml:Assertion></samlp:Response>`;
}
const attr = (name: string, ...vals: string[]) =>
  `<saml:Attribute Name="${name}">${vals.map((v) => `<saml:AttributeValue>${v}</saml:AttributeValue>`).join("")}</saml:Attribute>`;
const run = (name: string, input: Record<string, unknown>, session = createSession({ env: {} })) =>
  executeTool(name, input, { session });

describe("masking and path refusals keep personal data and outside paths hidden", () => {
  it("masking and path refusals keep personal data and outside paths hidden", async () => {
    // C1 load_artifact single-line files
    {
      // single-line and oversized input is never echoed
      {
        // does not echo names or tokens, with masking on or off
        // does not echo names or opaque tokens, still shows real codes
        {
          const dir = tmp();
          const s = createSession({ env: {} });
          for (const [file, text] of [["n.txt", "Jane Doeberg"], ["t.txt", "rt_9f8e7d6c5b4a3f2e1d0c9b8a"]] as const) {
            writeFileSync(join(dir, file), text);
            const r = await run("load_artifact", { path: join(dir, file) }, s);
            const json = JSON.stringify(r);
            expect(json).not.toContain(text);
            expect(json).toContain("lookup_error_code");
          }
          writeFileSync(join(dir, "c.txt"), "AADSTS50105");
          expect(JSON.stringify(await run("load_artifact", { path: join(dir, "c.txt") }, s))).toContain("AADSTS50105");
          writeFileSync(join(dir, "c2.txt"), "invalid_grant");
          expect(JSON.stringify(await run("load_artifact", { path: join(dir, "c2.txt") }, s))).toContain("invalid_grant");
        }
        // does not echo a name even with masking off
        {
          const dir = tmp();
          writeFileSync(join(dir, "n.txt"), "Jane Doeberg");
          const r = await run("load_artifact", { path: join(dir, "n.txt") }, createSession({ mask: false, env: {} }));
          expect(JSON.stringify(r)).not.toContain("Jane Doeberg");
        }
        // rejects pasted content over 10 MB
        {
          const big = "a".repeat(MAX_ARTIFACT_BYTES + 1);
          const r: any = await run("parse_saml_response", { xml: big });
          expect(r.success).toBe(false);
          expect(r.error).toBe(
            "Pasted content is 10.0 MB; the limit is 10 MB. Save it to a file and use load_artifact.",
          );
          const multi = "é".repeat(MAX_ARTIFACT_BYTES / 2 + 1);
          expect(((await run("decode_jwt", { token: multi })) as any).error).toContain("Pasted content is");
        }
      }
    }
    // I1 JWT claim masking
    {
      const xml = samlXml({ attrs: attr("2.5.4.42", "Jane") });
      // masks personal values but keeps issuers, URLs, URNs and OIDs
      {
        // masks case/underscore variants and unknown personal claims, keeps structural claims
        {
          const m = new Masker({ enabled: true });
          const out = maskClaims(
            {
              Email: "Jane.Roe@contoso.com", given_Name: "Jane", displayName: "Jane Roe",
              onprem_sid: "S-1-5-21-1-2-3-1001", employee_id: "E12345", "Family-Name": "Roe",
              iss: "https://login.example.com", aud: "api://x", tid: "t-1", azp: "a", appid: "b", ver: "2.0",
              scp: "read", amr: ["pwd"], acr: "1", nonce: "n", iat: 1, exp: 2, nbf: 1, auth_time: 1,
              at_hash: "h", c_hash: "h", idp: "https://sts", uti: "u",
            },
            m,
          );
          const json = JSON.stringify(out);
          for (const s of ["Jane", "Roe", "S-1-5-21", "E12345"]) expect(json).not.toContain(s);
          expect(out["iss"]).toBe("https://login.example.com");
          expect(out["aud"]).toBe("api://x");
          expect(out["tid"]).toBe("t-1");
          expect(out["scp"]).toBe("read");
          expect(out["idp"]).toBe("https://sts");
          expect(out["uti"]).toBe("u");
          expect(out["amr"]).toEqual(["pwd"]);
        }
        // keeps the issuer when an attribute value equals it
        {
          const xml = samlXml({ attrs: attr("ssoUrl", "https://idp.example.com") });
          const json = JSON.stringify(await run("parse_saml_response", { xml }));
          expect(json).toContain('"issuer":"https://idp.example.com"');
          expect(json).toContain("value_");
        }
        // OID attribute names survive masking
        // survives in parse, load_artifact summary and decoded XML
        {
          const dir = tmp();
          writeFileSync(join(dir, "a.xml"), xml);
          const s = createSession({ env: {} });
          expect(JSON.stringify(await run("parse_saml_response", { xml }, s))).toContain('"2.5.4.42"');
          const loaded = JSON.stringify(await run("load_artifact", { path: join(dir, "a.xml") }, s));
          expect(loaded).toContain('"attributeNames":["2.5.4.42"]');
          const dec = JSON.stringify(
            await run("decode_saml_assertion", { base64: Buffer.from(xml).toString("base64") }, s),
          );
          expect(dec).toContain('Name=\\"2.5.4.42\\"');
          expect(dec).not.toContain("Jane");
        }
        // name keys survive in deep; free text is still masked
        {
          const m = new Masker({ enabled: true });
          const out = m.deep({
            attributeNames: ["2.5.4.42"], attribute: "2.5.4.42", source: "2.5.4.42",
            name: "2.5.4.42", friendlyName: "2.5.4.42", text: "from 2.5.4.42", other: "2.5.4.42",
          }) as Record<string, unknown>;
          expect(out["attributeNames"]).toEqual(["2.5.4.42"]);
          for (const k of ["attribute", "source", "name", "friendlyName"]) expect(out[k]).toBe("2.5.4.42");
          expect(out["text"]).toMatch(/^from ip_/);
          expect(out["other"]).toMatch(/^ip_/);
        }
        // verdict quoting an OID attribute name survives
        {
          const x = samlXml({ attrs: attr("2.5.4.42", "jdoe") });
          const r = JSON.stringify(await run("check_identity_values", { content: x, expectedUser: "jdoe" }));
          expect(r).toContain("2.5.4.42");
          expect(r).not.toContain("ip_");
        }
      }
    }
    // I3 IPs and phones inside URLs/URNs
    {
      const on = (s: string) => maskPatterns(s, (k) => (k === "email" ? "E" : `<${k}>`));
      // masking leaves URLs and URNs readable but not emails
      {
        // leaves URL and URN spans alone
        expect(on('Destination="https://10.1.2.3/acs"')).toBe('Destination="https://10.1.2.3/acs"');
        expect(on("https://[2001:db8::1]:8443/x")).toBe("https://[2001:db8::1]:8443/x");
        expect(on("urn:example:host:10.1.2.3")).toBe("urn:example:host:10.1.2.3");
        expect(on("https://x.example/p/+14155550134")).toBe("https://x.example/p/+14155550134");
        expect(on("host 10.1.2.3 down")).toBe("host <ip> down");
        // still masks emails inside URLs
        expect(on("https://x.example/u/jane@c.com")).toBe("https://x.example/u/E");
        // tool output keeps Destination
        {
          const r = await run("parse_saml_response", { xml: samlXml({ dest: "https://10.1.2.3/acs" }) });
          expect(JSON.stringify(r)).toContain("https://10.1.2.3/acs");
        }
      }
    }
    // I4 stale masked tokens
    {
      // masked inputs are flagged or keep their kind
      {
        // unknown masked inputs are flagged, not compared
        {
          const xml = samlXml({ attrs: attr("groups", "Finance") });
          const s = createSession({ env: {} });
          const a = s.addArtifact(xml);
          const r: any = await run(
            "check_identity_values",
            { artifact_id: a.id, expectedUser: "user_deadbeef", expectedGroups: ["group_00000000"] },
            s,
          );
          expect(r.success).toBe(true);
          expect(r.data.expectedUser.every((e: any) => e.match === "unknown_masked_input")).toBe(true);
          expect(r.data.groups.expected[0].match).toBe("unknown_masked_input");
          expect(r.data.verdicts).toContain(
            "A masked value was not recognised in this session; reload the artifact or pass the raw value.",
          );
          const r2: any = await run("check_identity_values", { artifact_id: a.id, expectedUser: "j***@contoso.com" }, s);
          expect(r2.data.expectedUser.every((e: any) => e.match === "unknown_masked_input")).toBe(true);
        }
        // a role_ input keeps its kind
        {
          const xml = samlXml({ attrs: attr("groups", "Finance") + attr("role", "Admin") });
          const s = createSession({ env: {} });
          const a = s.addArtifact(xml);
          const parsed = JSON.stringify(await run("parse_saml_response", { artifact_id: a.id }, s));
          const roleTok = /role_[0-9a-f]{8}/.exec(parsed)![0];
          const r: any = await run("check_identity_values", { artifact_id: a.id, expectedGroups: [roleTok] }, s);
          expect(r.data.groups.expected[0].group).toBe(roleTok);
        }
      }
    }
    // I5 / Minor d path oracle
    {
      // refusals never reveal whether an outside path exists
      {
        // reports outside before not-found, not-a-file or size
        {
          const root = tmp();
          const other = tmp();
          mkdirSync(join(other, "sub"));
          writeFileSync(join(other, "big.xml"), "x");
          truncateSync(join(other, "big.xml"), MAX_ARTIFACT_BYTES + 1);
          const s = createSession({ allowedRoots: [root], env: {} });
          for (const p of [join(other, "missing.xml"), join(other, "sub"), join(other, "big.xml"), join(other, "no/such/dir/x.xml")]) {
            const r: any = await run("load_artifact", { path: p }, s);
            expect(r.error).toContain("outside");
            expect(r.error).not.toMatch(/not found|regular|limit/);
          }
          const inside: any = await run("load_artifact", { path: join(root, "missing.xml") }, s);
          expect(inside.error).toContain("file not found");
        }
        // dir allowlist also applies before stat
        {
          const allowed = tmp();
          const other = tmp();
          const s = createSession({ env: { SSO_INTEGRATION_AGENT_ALLOWED_DIRS: allowed } });
          const r: any = await run("load_artifact", { path: join(other, "missing.xml") }, s);
          expect(r.error).toContain("SSO_INTEGRATION_AGENT_ALLOWED_DIRS");
        }
        // an entry named ..foo inside the root is inside
        {
          const root = tmp();
          writeFileSync(join(root, "..foo"), "AADSTS50105");
          const s = createSession({ allowedRoots: [root], env: {} });
          const r: any = await run("load_artifact", { path: join(root, "..foo") }, s);
          expect(r.success).toBe(true);
        }
      }
    }
  });
});




