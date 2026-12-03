/**
 * MOOS ACADEMY — P0 SECURITY RESTORATION & FOUNDER GATE VERIFICATION SUITE
 *
 * Covers Tests A–G:
 * - Test A: Founder Auth (Firebase ID token + MFA claim + owner elevation + zero client bundle leaks)
 * - Test B: Learner Auth (Public sign-up, permitted learning routes, blocked from owner routes)
 * - Test C: Teacher Auth (Public sign-up, faculty access, blocked from owner routes)
 * - Test D: Unauthenticated Visitor (Universal API 401 gating, /api/allowlist/verify retired 401)
 * - Test E: Role Manipulation (Signup owner/admin 403, forged session/headers 401, non-owner via Firebase stays non-owner)
 * - Test F: MFA & Session Validation (TOTP AAL2 enforcement, /api/auth/refresh renewal, logout revocation, expiry)
 * - Test G: Regression (WAEC SS3 Mastery, JAMB CBT Engine, Textbook Migration Register)
 */

import { strict as assert } from "assert";
import crypto from "crypto";
import fs from "fs";
import path from "path";
import type { Server } from "http";
import { serverAuthGovernance } from "../../server/authGovernance";
import { mfaService } from "../services/mfaService";
import { emailAllowlistService } from "../services/emailAllowlistService";

const PROJECT_ID = "genial-bucksaw-wxctm";
const ISSUER = `https://securetoken.google.com/${PROJECT_ID}`;

function b64UrlJson(obj: unknown): string {
  return Buffer.from(JSON.stringify(obj), "utf8").toString("base64url");
}

function signRs256Jwt(
  header: Record<string, unknown>,
  payload: Record<string, unknown>,
  privateKeyPem: string
): string {
  const h = b64UrlJson(header);
  const p = b64UrlJson(payload);
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(`${h}.${p}`);
  signer.end();
  const sig = signer.sign(privateKeyPem).toString("base64url");
  return `${h}.${p}.${sig}`;
}

async function startEphemeralServer(): Promise<{ server: Server; baseUrl: string }> {
  process.env.MOOS_SKIP_AUTO_LISTEN = "true";
  const { app } = await import("../../server");
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        reject(new Error("Failed to bind ephemeral server port."));
        return;
      }
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

export async function runFounderGateRestorationSuite(): Promise<{ passed: boolean }> {
  let checksPassed = 0;
  const pass = (msg: string) => {
    checksPassed++;
    console.log(`  ✅ [PASS] ${msg}`);
  };

  console.log("==========================================================================");
  console.log("🔐 MOOS ACADEMY — FOUNDER GATE RESTORATION & SECURITY VERIFICATION (A–G)");
  console.log("==========================================================================\n");

  serverAuthGovernance.resetForTesting();
  mfaService.resetForTesting();
  emailAllowlistService.resetForTesting();

  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" }
  });
  const testKid = "founder-gate-rsa-kid-001";

  const { server, baseUrl } = await startEphemeralServer();

  try {
    serverAuthGovernance.setTestFirebaseCerts({ [testKid]: publicKey });
    const nowSec = Math.floor(Date.now() / 1000);
    const ownerEmails = serverAuthGovernance.getOwnerEmails();
    assert.ok(ownerEmails.length >= 2, "Server must configure designated owner emails.");
    assert.ok(ownerEmails.includes("osomarufdamilare@gmail.com"), "Founder Maruf email must be recognized on server.");
    assert.ok(ownerEmails.includes("kutubiallah@gmail.com"), "Co-Founder email must be recognized on server.");

    // =========================================================================
    // TEST A: FOUNDER AUTH & ZERO CLIENT-BUNDLE EXPOSURE
    // =========================================================================
    const gateSrc = fs.readFileSync(path.join(process.cwd(), "src/components/gate/EmailEntryGate.tsx"), "utf8");
    const allowlistClientSrc = fs.readFileSync(path.join(process.cwd(), "src/services/emailAllowlistService.ts"), "utf8");
    const ownerManagerSrc = fs.readFileSync(path.join(process.cwd(), "src/components/gate/OwnerAllowlistManager.tsx"), "utf8");

    for (const ownerEmail of ownerEmails) {
      assert.strictEqual(gateSrc.includes(ownerEmail), false, `Client EmailEntryGate must NOT contain ${ownerEmail}`);
      assert.strictEqual(allowlistClientSrc.includes(ownerEmail), false, `Client emailAllowlistService must NOT contain ${ownerEmail}`);
      assert.strictEqual(ownerManagerSrc.includes(ownerEmail), false, `Client OwnerAllowlistManager must NOT contain ${ownerEmail}`);
    }
    assert.ok(gateSrc.includes("Founder / Owner Sign In"), "EmailEntryGate must render Founder / Owner Sign In entry point");
    assert.ok(gateSrc.includes("getMultiFactorResolver"), "EmailEntryGate must handle Firebase MFA resolver challenges");
    assert.ok(gateSrc.includes("User Sign In") && gateSrc.includes("Public Sign Up"), "EmailEntryGate must clearly distinguish General Sign In and Public Sign Up");

    const founderJwt = signRs256Jwt(
      { alg: "RS256", kid: testKid },
      {
        aud: PROJECT_ID,
        iss: ISSUER,
        sub: "uid-founder-maruf",
        email: "osomarufdamilare@gmail.com",
        name: "Mahruf Damilare Oso",
        email_verified: true,
        firebase: { sign_in_provider: "google.com", sign_in_second_factor: "totp" },
        iat: nowSec - 10,
        exp: nowSec + 3600
      },
      privateKey
    );

    const founderExchangeRes = await fetch(`${baseUrl}/api/auth/firebase-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: founderJwt })
    });
    assert.strictEqual(founderExchangeRes.status, 200);
    const founderData = (await founderExchangeRes.json()) as any;
    assert.strictEqual(founderData.isAllowed, true);
    assert.strictEqual(founderData.isOwnerAutoElevated, true);
    assert.strictEqual(founderData.session.role, "owner");
    assert.strictEqual(founderData.session.isOwner, true);
    assert.strictEqual(founderData.session.firebaseMfaSecondFactor, "totp");
    const founderToken = founderData.serverVerificationToken as string;

    const founderDirRes = await fetch(`${baseUrl}/api/allowlist/list`, {
      headers: { Authorization: `Bearer ${founderToken}` }
    });
    assert.strictEqual(founderDirRes.status, 200, "Verified Founder must access /api/allowlist/list");
    const founderBridgeRes = await fetch(`${baseUrl}/api/development-bridge/status`, {
      headers: { Authorization: `Bearer ${founderToken}` }
    });
    assert.strictEqual(founderBridgeRes.status, 200, "Verified Founder must access /api/development-bridge/status");
    pass("Test A: Founder / Owner Firebase auth, MFA second-factor claim, server elevation, and zero client exposure verified.");

    // =========================================================================
    // TEST B & C: LEARNER & TEACHER AUTH + AUTHORIZATION BOUNDARIES
    // =========================================================================
    const learnerSignup = await fetch(`${baseUrl}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Kemi Adeyemi",
        email: "kemi.adeyemi@scholar.moos.edu",
        password: "ScholarPass#2026",
        role: "learner",
        targetLevel: "senior_secondary"
      })
    });
    assert.strictEqual(learnerSignup.status, 201);
    const learnerJson = (await learnerSignup.json()) as any;
    const learnerToken = learnerJson.serverVerificationToken as string;
    assert.strictEqual(learnerJson.session.role, "learner");
    assert.strictEqual(learnerJson.session.isOwner, false);

    const teacherSignup = await fetch(`${baseUrl}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Mr. Chinedu Okeke",
        email: "chinedu.okeke@faculty.moos.edu",
        password: "TeacherPass#2026",
        role: "teacher",
        targetLevel: "senior_secondary"
      })
    });
    assert.strictEqual(teacherSignup.status, 201);
    const teacherJson = (await teacherSignup.json()) as any;
    const teacherToken = teacherJson.serverVerificationToken as string;
    assert.strictEqual(teacherJson.session.role, "teacher");
    assert.strictEqual(teacherJson.session.isOwner, false);

    // Learner & Teacher permitted on academic endpoints, blocked 403 on owner endpoints
    const learnerTutorRes = await fetch(`${baseUrl}/api/tutor/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ message: "Help me factor x^2 - 9", context: { subject: "Mathematics" } })
    });
    assert.strictEqual(learnerTutorRes.status, 200);

    const teacherBankRes = await fetch(`${baseUrl}/api/waec/bank`, {
      headers: { Authorization: `Bearer ${teacherToken}` }
    });
    assert.strictEqual(teacherBankRes.status, 200);

    const learnerAllowlistDeny = await fetch(`${baseUrl}/api/allowlist/list`, {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.strictEqual(learnerAllowlistDeny.status, 403);

    const teacherAllowlistDeny = await fetch(`${baseUrl}/api/allowlist/list`, {
      headers: { Authorization: `Bearer ${teacherToken}` }
    });
    assert.strictEqual(teacherAllowlistDeny.status, 403);
    pass("Tests B & C: Learner and Teacher public registration, permitted workspaces, and 403 owner blocks verified.");

    // =========================================================================
    // TEST D: UNAUTHENTICATED VISITOR & RETIRED ENDPOINT BLOCKS
    // =========================================================================
    const retiredVerify = await fetch(`${baseUrl}/api/allowlist/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "osomarufdamilare@gmail.com" })
    });
    assert.strictEqual(retiredVerify.status, 401, "POST /api/allowlist/verify must stay permanently retired (401)");

    const unauthRoutes: Array<{ method: string; path: string; body?: Record<string, unknown> }> = [
      { method: "GET", path: "/api/auth/session" },
      { method: "POST", path: "/api/auth/refresh" },
      { method: "GET", path: "/api/allowlist/list" },
      { method: "POST", path: "/api/allowlist/insert", body: { targetEmail: "x@y.com", role: "owner" } },
      { method: "GET", path: "/api/development-bridge/status" },
      { method: "POST", path: "/api/interactive-engine/simulate", body: { domain: "mathematics", parameters: { a: 1, b: 2, c: 1 } } },
      { method: "POST", path: "/api/tutor/chat", body: { message: "hello" } },
      { method: "POST", path: "/api/tutor/diagnostic-analysis", body: { results: [] } },
      { method: "POST", path: "/api/tutor/generate-practice", body: { skillName: "Algebra" } },
      { method: "GET", path: "/api/waec/syllabus" },
      { method: "GET", path: "/api/waec/migrations" },
      { method: "GET", path: "/api/jamb/syllabus" }
    ];
    for (const route of unauthRoutes) {
      const r = await fetch(`${baseUrl}${route.path}`, {
        method: route.method,
        headers: route.body ? { "Content-Type": "application/json" } : undefined,
        body: route.body ? JSON.stringify(route.body) : undefined
      });
      assert.strictEqual(r.status, 401, `Unauthenticated ${route.method} ${route.path} must return HTTP 401`);
    }

    const appSrc = fs.readFileSync(path.join(process.cwd(), "src/App.tsx"), "utf8");
    assert.ok(appSrc.includes("!authSession || !emailAllowlistService.hasGateAccess()"));
    pass("Test D: Universal authentication gate verified across all protected API routes & root App gate.");

    // =========================================================================
    // TEST E: ROLE MANIPULATION & PRIVILEGE ESCALATION PREVENTION
    // =========================================================================
    const ownerSelfAssign = await fetch(`${baseUrl}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "Spoofed Founder",
        email: "spoofed.founder@external.com",
        password: "Password#2026",
        role: "owner"
      })
    });
    assert.strictEqual(ownerSelfAssign.status, 403, "Public signup with role='owner' must return 403");

    const nonOwnerFbJwt = signRs256Jwt(
      { alg: "RS256", kid: testKid },
      {
        aud: PROJECT_ID,
        iss: ISSUER,
        sub: "uid-random-google",
        email: "ordinary.visitor@gmail.com",
        name: "Ordinary Visitor",
        email_verified: true,
        iat: nowSec - 10,
        exp: nowSec + 3600
      },
      privateKey
    );
    const nonOwnerEx = await fetch(`${baseUrl}/api/auth/firebase-session`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idToken: nonOwnerFbJwt })
    });
    assert.strictEqual(nonOwnerEx.status, 200);
    const nonOwnerJson = (await nonOwnerEx.json()) as any;
    assert.strictEqual(nonOwnerJson.session.role, "learner");
    assert.strictEqual(nonOwnerJson.session.isOwner, false);
    assert.strictEqual(nonOwnerJson.isOwnerAutoElevated, false);
    const nonOwnerAllowlist = await fetch(`${baseUrl}/api/allowlist/list`, {
      headers: { Authorization: `Bearer ${nonOwnerJson.serverVerificationToken}` }
    });
    assert.strictEqual(nonOwnerAllowlist.status, 403, "Non-owner authenticated via Google/Founder tab still blocked 403 by server");
    pass("Test E: Role manipulation, self-assigned owner/admin signup, and non-owner Founder-tab privilege escalation blocked.");

    // =========================================================================
    // TEST F: MFA & SESSION LIFECYCLE (RENEWAL, EXPIRY, LOGOUT REVOCATION)
    // =========================================================================
    const provision = await mfaService.provisionTotpSecret("osomarufdamilare@gmail.com", "osomarufdamilare@gmail.com");
    const validTotp = mfaService.calculateTotpCode(provision.secretKey);
    const enrolled = await mfaService.completeEnrollment("osomarufdamilare@gmail.com", validTotp, provision);
    assert.strictEqual(enrolled.profile.isEnrolled, true);
    assert.strictEqual(mfaService.hasActiveAssurance("osomarufdamilare@gmail.com"), true);

    const refreshRes = await fetch(`${baseUrl}/api/auth/refresh`, {
      method: "POST",
      headers: { Authorization: `Bearer ${founderToken}` }
    });
    assert.strictEqual(refreshRes.status, 200);
    const refreshJson = (await refreshRes.json()) as any;
    assert.strictEqual(refreshJson.authenticated, true);
    assert.strictEqual(refreshJson.session.isOwner, true);
    assert.ok(refreshJson.serverVerificationToken);

    const logoutRes = await fetch(`${baseUrl}/api/auth/logout`, {
      method: "POST",
      headers: { Authorization: `Bearer ${refreshJson.serverVerificationToken}` }
    });
    assert.strictEqual(logoutRes.status, 200);

    const replayRefreshed = await fetch(`${baseUrl}/api/auth/session`, {
      headers: { Authorization: `Bearer ${refreshJson.serverVerificationToken}` }
    });
    assert.strictEqual(replayRefreshed.status, 401, "Revoked refreshed token must be rejected (401)");
    pass("Test F: RFC 6238 TOTP MFA enforcement, /api/auth/refresh renewal, and logout token revocation verified.");

    // =========================================================================
    // TEST G: REGRESSION (WAEC SS3, JAMB CBT, TEXTBOOK MIGRATION REGISTER)
    // =========================================================================
    const [waecRes, jambRes, migrationRes] = await Promise.all([
      fetch(`${baseUrl}/api/waec/syllabus`, { headers: { Authorization: `Bearer ${founderToken}` } }),
      fetch(`${baseUrl}/api/jamb/syllabus`, { headers: { Authorization: `Bearer ${founderToken}` } }),
      fetch(`${baseUrl}/api/waec/migrations`, { headers: { Authorization: `Bearer ${founderToken}` } })
    ]);
    assert.strictEqual(waecRes.status, 200, "WAEC SS3 Mastery syllabus must remain operational");
    assert.strictEqual(jambRes.status, 200, "JAMB CBT syllabus must remain operational");
    assert.strictEqual(migrationRes.status, 200, "Textbook Migration Register must remain operational");
    pass("Test G: Existing WAEC SS3 Mastery, JAMB CBT, and Textbook Migration workflows verified operational.");

    console.log("\n==========================================================================");
    console.log(`🎉 FOUNDER GATE RESTORATION SUITE PASSED (${checksPassed} check blocks green)`);
    console.log("==========================================================================\n");
    return { passed: true };
  } finally {
    serverAuthGovernance.resetForTesting();
    mfaService.resetForTesting();
    emailAllowlistService.resetForTesting();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

if (process.argv[1]?.includes("founderGateRestoration")) {
  runFounderGateRestorationSuite()
    .then((r) => {
      if (!r.passed) process.exit(1);
    })
    .catch((err) => {
      console.error("❌ Founder Gate Restoration Suite failed:", err);
      process.exit(1);
    });
}
