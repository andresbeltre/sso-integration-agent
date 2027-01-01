// Live sign-in: start the test app, drive a real browser through the IdP's
// sign-in page as the test user, then run `sso-integration-agent verify` on what the
// app received. Exit 0 only when the app accepted the sign-in AND verify's
// verdict is "working".
//
//   LIVE_TARGET=okta-saml LIVE_IDP_METADATA=./okta-idp.xml \
//   LIVE_USERNAME=... LIVE_PASSWORD=... pnpm signin
//
// Screenshots of every page go to the output directory. Passwords are typed
// into the IdP's page only; they are never printed or written to disk.
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { startServer } from "./server.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const here = dirname(fileURLToPath(import.meta.url));
const CLI = resolve(here, "../../packages/cli/dist/bin/index.js");

/** Fill the first visible field matching one of the selectors. */
async function fillFirst(page, selectors, value) {
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.isVisible().catch(() => false)) {
      await el.fill(value);
      return true;
    }
  }
  return false;
}

async function clickFirst(page, selectors) {
  for (const sel of selectors) {
    const el = page.locator(sel).first();
    if (await el.isVisible().catch(() => false)) {
      // A page can re-render between the check and the click; try the next
      // loop round instead of waiting 30 seconds on a detached element.
      return el.click({ timeout: 5_000 }).then(() => true, () => false);
    }
  }
  return false;
}

const USER_FIELDS = ['input[name="loginfmt"]', 'input[name="login"]', "#identifierId", 'input[name="identifier"]', 'input[name="username"]', 'input[type="email"]', 'input[autocomplete="username"]'];
const PASS_FIELDS = ['input[name="passwd"]', 'input[name="Passwd"]', 'input[name="credentials.passcode"]', 'input[name="password"]', 'input[type="password"]'];
const NEXT_BUTTONS = ["#idSIButton9", "#identifierNext button", "#passwordNext button", 'input[type="submit"]', 'button[type="submit"]', 'input[value="Next"]', 'input[value="Verify"]', 'button:has-text("Next")', 'button:has-text("Sign in")', 'button:has-text("Verify")'];
// Entra's "Stay signed in?" prompt: answer No so the test leaves no session.
// Only the No button: Entra's password page has a back arrow with the same id.
const STAY_SIGNED_IN_NO = ['input#idBtn_Back[value="No"]', 'button#idBtn_Back:text-is("No")'];

// Entra's "Verify your identity" page lists the second-step methods; a person
// has to pick one before anything is sent. In LIVE_HEADED mode the harness
// picks the first of these it finds, so the prompt reaches the phone at once.
const ENTRA_MFA_METHODS = ['div[data-value="PhoneAppNotification"]', 'div[data-value="PhoneAppOTP"]', 'div[data-value="OneWaySMS"]', 'div[data-value="TwoWayVoiceMobile"]'];

/**
 * Sign in on whatever IdP page is showing until the browser is back at the
 * test app. Handles one-page and two-page (identifier first) forms.
 */
async function signIn(page, baseUrl, username, password, shot, timeoutMs = 120_000, handsOff = false) {
  const deadline = Date.now() + timeoutMs;
  let typedUser = false;
  let userTypedAt = ""; // the page address when the username was typed
  let userTries = 0;
  let typedPass = false;
  let extraClicks = 0;
  let passSubmits = 0;
  let pickedMfa = false;
  for (let step = 0; Date.now() < deadline; step++) {
    await page.waitForLoadState("domcontentloaded").catch(() => {});
    await shot(`step-${String(step).padStart(2, "0")}`);
    if (page.url().startsWith(baseUrl) && !page.url().includes("/login")) return;
    if (await clickFirst(page, STAY_SIGNED_IN_NO)) continue;
    let acted = false;
    if (!typedPass && (await fillFirst(page, PASS_FIELDS, password))) {
      typedPass = true;
      acted = true;
    } else if (
      // Type the username once, and again if the IdP reloads the page and
      // shows the username form a second time (Entra can answer the first
      // Next with a reload that adds sso_reload=true to the address).
      (!typedUser || (!typedPass && userTries < 3 && page.url() !== userTypedAt)) &&
      (await fillFirst(page, USER_FIELDS, username))
    ) {
      typedUser = true;
      userTypedAt = page.url();
      userTries++;
      acted = true;
    }
    if (acted) await clickFirst(page, NEXT_BUTTONS);
    // The password is typed but its page is still showing: the submit click
    // may not have landed (a page can re-render under it). Press it again.
    else if (typedPass && passSubmits < 2 && (await page.locator(PASS_FIELDS.join(", ")).first().isVisible().catch(() => false)) &&
      (await clickFirst(page, NEXT_BUTTONS))) {
      passSubmits++;
      acted = true;
    }
    else if (handsOff && typedPass && !pickedMfa && (await clickFirst(page, ENTRA_MFA_METHODS))) {
      pickedMfa = true;
      acted = true;
    }
    // After the password: a consent or "continue" page. Click through a few.
    // With a person at the window (LIVE_HEADED=1), leave the MFA and other
    // pages after the password to them: extra clicks would fight theirs.
    else if (!handsOff && typedPass && extraClicks < 3 && (await clickFirst(page, ['button:has-text("Continue")', 'button:has-text("Accept")', 'input[value="Accept"]', ...NEXT_BUTTONS]))) {
      extraClicks++;
      acted = true;
    }
    await page.waitForTimeout(acted ? 2500 : 1500);
  }
  throw new Error(`Did not get back to ${baseUrl} in time; last page: ${page.url()}. MFA or a consent prompt may be in the way; see the screenshots.`);
}

export async function runSignIn(env = process.env) {
  const username = env.LIVE_USERNAME;
  const password = env.LIVE_PASSWORD;
  if (!username || !password) throw new Error("Set LIVE_USERNAME and LIVE_PASSWORD (the IdP test user).");

  const app = await startServer({}, env);
  const { config: cfg } = app;
  // LIVE_CHROMIUM_PATH: use a browser that is already installed (in Claude Code
  // cloud sessions: /opt/pw-browsers/chromium).
  // LIVE_HEADED=1: show the browser window, so a person can answer an MFA
  // prompt (such as Authenticator number matching) that the harness can't.
  const browser = await chromium.launch({
    headless: env.LIVE_HEADED !== "1",
    ...(env.LIVE_CHROMIUM_PATH ? { executablePath: env.LIVE_CHROMIUM_PATH } : {}),
  });
  const context = await browser.newContext({ ignoreHTTPSErrors: true });
  const page = await context.newPage();
  const shot = (name) => page.screenshot({ path: join(cfg.outDir, `${name}.png`) }).catch(() => {});
  const summary = { target: cfg.target, startedAt: new Date().toISOString(), outDir: cfg.outDir };
  try {
    await page.goto(`${app.url}/${cfg.protocol}/login`);
    const headed = env.LIVE_HEADED === "1";
    await signIn(page, app.url, username, password, shot, headed ? 300_000 : 120_000, headed);
    await page.waitForSelector("#status", { timeout: 15_000 });
    await shot("result");
    const result = app.result();
    summary.app = result ?? { ok: false, error: "The test app received nothing." };

    const verifyArgs = cfg.protocol === "saml"
      ? ["--protocol", "saml", "--idp", cfg.idpId, "--idp-metadata", cfg.idpMetadataPath, "--entity-id", cfg.spEntityId, "--acs-url", cfg.acsUrl,
         ...(cfg.nameIdFormat ? ["--name-id-format", cfg.nameIdFormat] : []), ...(result?.files?.samlResponse ? ["--saml-response", result.files.samlResponse] : [])]
      : ["--protocol", "oidc", "--idp", cfg.idpId, "--discovery", join(cfg.outDir, "openid-configuration.json"), "--client-id", cfg.clientId, "--issuer", cfg.issuer,
         ...(result?.files?.idToken ? ["--id-token", result.files.idToken] : [])];
    let verifyOut;
    try {
      verifyOut = execFileSync(process.execPath, [CLI, "verify", ...verifyArgs, "--json"], { encoding: "utf8" });
    } catch (err) {
      verifyOut = err.stdout; // exit 2 = a check failed; the JSON is still on stdout
    }
    summary.verify = JSON.parse(verifyOut);
    summary.passed = Boolean(summary.app.ok) && summary.verify.verdict === "working";
  } catch (err) {
    await shot("error");
    summary.passed = false;
    summary.error = String(err?.message ?? err);
  } finally {
    summary.finishedAt = new Date().toISOString();
    writeFileSync(join(cfg.outDir, "summary.json"), JSON.stringify(summary, null, 2));
    await browser.close();
    await app.close();
  }
  return summary;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const s = await runSignIn();
  const v = s.verify;
  console.log(`${s.target}: app ${s.app?.ok ? "accepted the sign-in" : `rejected it (${s.app?.error ?? s.error})`}; verify verdict ${v?.verdict ?? "not run"}${v ? ` (${v.counts.pass} pass, ${v.counts.fail} fail, ${v.counts.warn} warn)` : ""}.`);
  for (const c of v?.checks ?? []) if (c.status === "fail" || c.status === "warn") console.log(`  ${c.status.toUpperCase()} ${c.title}: ${c.detail}`);
  console.log(`Details and screenshots: ${s.outDir}`);
  process.exit(s.passed ? 0 : 1);
}
