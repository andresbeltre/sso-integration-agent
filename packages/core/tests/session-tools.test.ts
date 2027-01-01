import { describe, it, expect, afterEach } from "vitest";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { readFileSync } from "node:fs";
import { executeTool } from "../src/tools/registry.js";
import { PASTED_NOTE } from "../src/tools/context.js";
import { createSession, getDefaultSession, resetDefaultSession } from "../src/session.js";

const FIX = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../fixtures");
const fx = (n: string) => path.join(FIX, n);
const mk = () => createSession({ allowedRoots: null, env: {} });

function ok(r: Awaited<ReturnType<typeof executeTool>>): Record<string, any> {
  if (!r.success) throw new Error(r.error);
  return r.data as Record<string, any>;
}

function jwt(payload: Record<string, unknown>): string {
  const b = (o: unknown) => Buffer.from(JSON.stringify(o)).toString("base64url");
  return `${b({ alg: "RS256", typ: "JWT" })}.${b(payload)}.c2lnbmF0dXJlLXZhbHVl`;
}

describe("session tools mask, decode and refuse bad references", () => {
  afterEach(() => {
      resetDefaultSession();
    });
  it("session tools mask, decode and refuse bad references", async () => {
    // session tools
    {
      // load_artifact and error text are masked; bad references are refused
      {
        // load_artifact returns a masked summary and refuses bad references
        // load_artifact returns an id, the type and a masked summary
        {
          const session = mk();
          const r = await executeTool("load_artifact", { path: fx("saml-response-broken.xml") }, { session });
          const d = ok(r);
          expect(d["type"]).toBe("saml_response_xml");
          expect(d["artifact_id"]).toMatch(/^art_/);
          const json = JSON.stringify(d);
          expect(json).not.toContain("bob.builder@contoso.com");
          const raw = readFileSync(fx("saml-response-broken.xml"), "utf-8");
          const nameId = /<(?:\w+:)?NameID[^>]*>([^<]+)</.exec(raw)?.[1];
          if (nameId) expect(json).not.toContain(nameId);
        }
        // unknown artifact id tells the AI to reload by path
        {
          const r = await executeTool("parse_idp_metadata", { artifact_id: "art_deadbeef" }, { session: mk() });
          expect(r.success).toBe(false);
          if (!r.success) expect(r.error).toContain("load the file again with load_artifact");
        }
        // tokens and errors never leak
        // decode_jwt never returns the token or signature, even with masking off
        {
          const token = jwt({ iss: "https://i", sub: "abc", exp: 1 });
          for (const session of [mk(), createSession({ mask: false, env: {}, allowedRoots: null })]) {
            const d = ok(await executeTool("decode_jwt", { token }, { session }));
            const json = JSON.stringify(d);
            expect(json).not.toContain(token);
            expect(json).not.toContain("c2lnbmF0dXJlLXZhbHVl");
            expect(d["privacyNote"]).toBe(PASTED_NOTE);
          }
        }
        // errors are masked
        {
          const r = await executeTool("parse_saml_response", { path: "/tmp/jane.doe@contoso.com.xml" }, { session: mk() });
          expect(r.success).toBe(false);
          if (!r.success) {
            expect(r.error).not.toContain("jane.doe@");
            expect(r.error).toContain("file not found");
          }
        }
      }
      resetDefaultSession();
      // tools accept exactly one of artifact_id, path or pasted content
      {
        // tools accept artifact_id, path or pasted content
        {
          const session = mk();
          const file = fx("idp-metadata.xml");
          const xml = readFileSync(file, "utf-8");
          const art = session.addArtifact(xml);
          const a = ok(await executeTool("parse_idp_metadata", { artifact_id: art.id }, { session }));
          const b = ok(await executeTool("parse_idp_metadata", { path: file }, { session }));
          const c = ok(await executeTool("parse_idp_metadata", { xml }, { session }));
          expect(a["entityId"]).toBeTruthy();
          expect(b["entityId"]).toBe(a["entityId"]);
          expect(c["entityId"]).toBe(a["entityId"]);
          expect(a["privacyNote"]).toBeUndefined();
          expect(b["privacyNote"]).toBeUndefined();
          expect(c["privacyNote"]).toBe(PASTED_NOTE);
          expect(c["artifact_id"]).toMatch(/^art_/);
        }
        // more than one source, or none, is an error
        {
          const session = mk();
          const art = session.addArtifact("<EntityDescriptor/>");
          for (const input of [{ artifact_id: art.id, xml: "<a/>" }, { path: fx("idp-metadata.xml"), xml: "<a/>" }, {}]) {
            const r = await executeTool("parse_idp_metadata", input, { session });
            expect(r).toEqual({ success: false, error: 'Provide exactly one of "artifact_id", "path" or "xml".' });
          }
        }
      }
      resetDefaultSession();
      // artifacts are decoded, stored and masked in the right session
      {
        // SAML artifacts are decoded, stored and masked
        // parse_saml_response decodes a base64 artifact
        {
          const session = mk();
          const raw = readFileSync(fx("saml-response-broken.xml"), "utf-8");
          const art = session.addArtifact(Buffer.from(raw).toString("base64"));
          expect(art.type).toBe("saml_assertion_b64");
          const d = ok(await executeTool("parse_saml_response", { artifact_id: art.id }, { session }));
          expect(String(d["issuer"])).toContain("okta");
        }
        // decode_saml_assertion stores the decoded XML and masks it
        {
          const raw = readFileSync(fx("saml-response-broken.xml"), "utf-8");
          const b64 = Buffer.from(raw).toString("base64");
          const session = mk();
          const d = ok(await executeTool("decode_saml_assertion", { base64: b64 }, { session }));
          const stored = session.getArtifact(d["artifact_id"]);
          expect(stored?.origin).toBe("derived");
          expect(stored?.content).toBe(raw);
          expect(d["xml"]).not.toContain("bob.builder@contoso.com");
          expect(d["hint"]).toContain("artifact_id");

          const sigXml = raw.replace(
            /<\/(\w+:)?Assertion>/,
            '<ds:Signature xmlns:ds="http://www.w3.org/2000/09/xmldsig#"><ds:SignatureValue>SIGSECRET123==</ds:SignatureValue></ds:Signature></$1Assertion>',
          );
          expect(sigXml).toContain("SIGSECRET123");
          const off = createSession({ mask: false, env: {}, allowedRoots: null });
          const d2 = ok(
            await executeTool(
              "decode_saml_assertion",
              { base64: Buffer.from(sigXml).toString("base64") },
              { session: off },
            ),
          );
          expect(d2["xml"]).not.toContain("SIGSECRET123");
          expect(d2["xml"]).toBe(sigXml.replace("SIGSECRET123==", "[removed]"));
          expect(off.getArtifact(d2["artifact_id"])?.content).toBe(sigXml);
        }
        // validate_oidc_claims accepts a payload or a JWT artifact
        // validate_oidc_claims accepts a pasted payload object
        {
          const session = mk();
          const d = ok(
            await executeTool("validate_oidc_claims", { payload: { iss: "https://i", sub: "u-1", aud: "x", exp: 1000 } }, { session }),
          );
          expect(d["privacyNote"]).toBe(PASTED_NOTE);
          expect(d["artifact_id"]).toMatch(/^art_/);
          const art = session.addArtifact("x");
          const r = await executeTool("validate_oidc_claims", { payload: { iss: "i" }, artifact_id: art.id }, { session });
          expect(r).toEqual({ success: false, error: 'Provide exactly one of "artifact_id", "path" or "payload".' });
        }
        // validate_oidc_claims runs on a JWT artifact
        {
          const session = mk();
          const art = session.addArtifact(
            jwt({ iss: "https://i", sub: "secret-subject-1", aud: "x", exp: 1000 }),
          );
          const d = ok(await executeTool("validate_oidc_claims", { artifact_id: art.id }, { session }));
          expect(d["valid"]).toBe(false);
          expect(d["issues"].some((i: any) => i.claim === "exp")).toBe(true);
          expect(JSON.stringify(d)).not.toContain("secret-subject-1");
        }
        // uses the default session when none is passed
        {
          const l = ok(await executeTool("load_artifact", { path: fx("saml-response-broken.xml") }));
          expect(getDefaultSession().getArtifact(l["artifact_id"])).toBeDefined();
          const r = await executeTool("parse_saml_response", { artifact_id: l["artifact_id"] });
          expect(r.success).toBe(true);
        }
      }
    }
  });
});
