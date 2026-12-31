import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { mkdtempSync, rmSync, writeFileSync, readFileSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path, { join } from "node:path";
import { createSession } from "@sso-integration-agent/core";
import {
  buildUserContent,
  InputError,
  MAX_IMAGE_BYTES,
  prepareInputs,
  readImage,
  type PreparedInput,
} from "../src/agent/inputs.js";
import { FIXTURES, HAR_PERSONAL, PERSONAL_XML, SECRETS } from "./helpers.js";

const session = (mask = true) => createSession({ mask, allowedRoots: null, env: {} });
const textOf = (p: PreparedInput) => JSON.stringify(buildUserContent(p));

function assertNoSecrets(s: string, extra: readonly string[] = []) {
  for (const secret of [...SECRETS, ...extra]) expect(s, `leaked ${secret}`).not.toContain(secret);
}

let dir: string;
beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "sso-cli-inputs-"));
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe("prepareInputs", () => {
  it("turns -i, --text and HAR input into ids and masked summaries", async () => {
    // loads -i into the store and sends id + masked summary only
    {
      const s = session();
      const p = await prepareInputs(s, { input: PERSONAL_XML });
      expect(p.artifacts).toHaveLength(1);
      const a = p.artifacts[0]!;
      expect(a.type).toBe("saml_response_xml");
      expect(s.getArtifact(a.id)?.content).toBe(readFileSync(PERSONAL_XML, "utf-8"));
      const text = textOf(p);
      expect(text).toContain(a.id);
      expect(text).toContain("SAML Response or Assertion XML");
      assertNoSecrets(text);
      expect(text).not.toContain(PERSONAL_XML);
      expect(text).not.toContain("saml-response-personal");
    }
    // resolves relative paths
    {
      const rel = path.relative(process.cwd(), join(FIXTURES, "idp-metadata.xml"));
      const p = await prepareInputs(session(), { input: rel });
      expect(p.artifacts[0]?.type).toBe("idp_metadata_xml");
    }
    // --text is stored, not sent raw
    {
      const s = session();
      const raw = "AADSTS50105: user Jane.Doe@contoso.com is not assigned";
      const p = await prepareInputs(s, { text: raw });
      const a = p.artifacts[0]!;
      expect(a.origin).toBe("pasted");
      expect(s.getArtifact(a.id)?.content).toBe(raw);
      const text = textOf(p);
      expect(text).toContain(a.id);
      expect(text).toContain("AADSTS50105");
      expect(text).toContain("--text");
      assertNoSecrets(text);
    }
    // -i pointing at a HAR is extracted
    {
      const copy = join(dir, "capture.json");
      copyFileSync(join(FIXTURES, "har", "saml-post.har"), copy);
      for (const input of [join(FIXTURES, "har", "saml-post.har"), copy]) {
        const s = session();
        const p = await prepareInputs(s, { input });
        expect(p.artifacts).toHaveLength(0);
        expect(p.har).toHaveLength(1);
        const text = textOf(p);
        const ids = [...text.matchAll(/art_[0-9a-f]{8}/g)].map((m) => m[0]);
        expect(ids.length).toBeGreaterThan(0);
        for (const id of ids) expect(s.getArtifact(id)).toBeDefined();
        assertNoSecrets(text, HAR_PERSONAL);
        expect(text).not.toContain(dir);
      }
    }
  });

  it("metadata failures warn, main input failure throws InputError", async () => {
    const p = await prepareInputs(session(), { text: "AADSTS50105", idpMetadata: join(dir, "missing.xml") });
    expect(p.warnings).toHaveLength(1);
    expect(p.warnings[0]).toContain("IdP metadata");
    await expect(prepareInputs(session(), { input: join(dir, "missing.xml") })).rejects.toBeInstanceOf(InputError);
    await expect(prepareInputs(session(), { har: join(dir, "missing.har") })).rejects.toBeInstanceOf(InputError);
    await expect(prepareInputs(session(), {})).rejects.toBeInstanceOf(InputError);
  });
});

describe("readImage", () => {
  const write = (name: string, bytes: Buffer) => {
    const f = join(dir, name);
    writeFileSync(f, bytes);
    return f;
  };

  it("accepts real images only and sends them first", async () => {
    // detects png, jpeg, gif and webp from magic bytes
    {
      const cases: [Buffer, string][] = [
        [Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]), "image/png"],
        [Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0, 0]), "image/jpeg"],
        [Buffer.from("GIF89a....", "latin1"), "image/gif"],
        [Buffer.concat([Buffer.from("RIFF"), Buffer.from([0, 0, 0, 0]), Buffer.from("WEBPVP8 ")]), "image/webp"],
      ];
      for (const [i, [bytes, type]] of cases.entries()) {
        const img = readImage(write(`img${i}.bin`, bytes));
        expect(img.mediaType).toBe(type);
        expect(Buffer.from(img.data, "base64").equals(bytes)).toBe(true);
      }
    }
    // refuses an image over the size limit
    {
      const big = Buffer.alloc(MAX_IMAGE_BYTES + 1);
      Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(big);
      const f = write("big.png", big);
      expect(() => readImage(f)).toThrow("5 MB");
    }
    // refuses a non-image
    {
      const f = write("fake.png", Buffer.from("<html>not an image</html>"));
      expect(() => readImage(f)).toThrow(InputError);
      expect(() => readImage(f)).toThrow("not a PNG, JPEG, GIF or WebP");
    }
    // refuses a missing file
    expect(() => readImage(join(dir, "nope.png"))).toThrow("file not found");
    // puts the image first and tells the agent to call triage_error
    {
      const png = join(dir, "shot.png");
      writeFileSync(png, Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3]));
      const p = await prepareInputs(session(), { image: png });
      const content = buildUserContent(p);
      expect(content).toHaveLength(2);
      expect(content[0]).toEqual({
        type: "image",
        source: { type: "base64", media_type: "image/png", data: readFileSync(png).toString("base64") },
      });
      expect(content[1]).toMatchObject({ type: "text" });
      expect((content[1] as { text: string }).text).toContain("triage_error");
    }
  });
});

