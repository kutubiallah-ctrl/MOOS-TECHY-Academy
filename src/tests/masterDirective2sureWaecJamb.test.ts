/**
 * MOOS ACADEMY — MASTER IMPLEMENTATION DIRECTIVE VERIFICATION SUITE
 *
 * Covers Suites A–E across:
 *  A. 2sure P/Q Sourcing Catalog, Authorised JSON/CSV Batch Import, Quarantine, Rights Clearance & Duplicate Rejection
 *  B. JAMB CBT Question Bank Enhancement (9 subjects preserved, sourced year/type filters, 180-Q Mode B exam, 400-mark scaling)
 *  C. WAEC SS3 Mastery Units (Hierarchy, Nigerian Context, MOOS Instructional Tiers, Distinct Remediation, Teacher Cohort Analytics & Unit Assignments, Disk Persistence)
 *  D. Security, RBAC & Cross-Student Isolation (401/403 enforcement)
 *  E. Regression Safeguards (Lesson completion never grants mastery; remediation provenance preserved)
 */

import { strict as assert } from "assert";
import crypto from "crypto";
import fs from "fs";
import os from "os";
import path from "path";
import type { Server } from "http";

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
  process.env.NODE_ENV = "test";
  const { app } = await import("../../server");
  return new Promise((resolve, reject) => {
    const server = app.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        reject(new Error("Failed to bind ephemeral port"));
        return;
      }
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function createFirebaseSessionToken(
  baseUrl: string,
  privateKey: string,
  kid: string,
  email: string,
  uid: string,
  name: string,
  requestedRole: "learner" | "teacher" = "learner"
): Promise<{ sessionToken: string; email: string }> {
  const nowSec = Math.floor(Date.now() / 1000);
  const idToken = signRs256Jwt(
    { alg: "RS256", kid },
    {
      aud: PROJECT_ID,
      iss: ISSUER,
      sub: uid,
      email,
      email_verified: true,
      name,
      iat: nowSec - 10,
      exp: nowSec + 3600
    },
    privateKey
  );

  const res = await fetch(`${baseUrl}/api/auth/firebase-session`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      idToken,
      fullName: name,
      requestedRole,
      countryCode: "NG",
      targetLevel: "Senior Secondary 3 (SS3)"
    })
  });
  const body = (await res.json()) as {
    isAllowed?: boolean;
    serverVerificationToken?: string;
    session?: { email: string };
  };
  assert.equal(res.status, 200, `Session exchange failed for ${email}: ${JSON.stringify(body)}`);
  assert(
    body.isAllowed && body.serverVerificationToken && body.session?.email,
    `Session token missing for ${email}: ${JSON.stringify(body)}`
  );
  return { sessionToken: body.serverVerificationToken, email: body.session.email };
}

async function runTests() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "moos-master-directive-"));
  const jambStatePath = path.join(tmpDir, "jamb-state.json");
  const waecStatePath = path.join(tmpDir, "waec-state.json");
  const sourcingStatePath = path.join(tmpDir, "sourcing-state.json");

  const originalFetch = globalThis.fetch;
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const publicPem = publicKey.export({ type: "spki", format: "pem" }).toString();
  const privatePem = privateKey.export({ type: "pkcs8", format: "pem" }).toString();
  const kid = "master-directive-test-kid";

  globalThis.fetch = (async (input: any, init?: any) => {
    const url = typeof input === "string" ? input : input?.toString?.() || "";
    if (url.startsWith("https://www.googleapis.com/robot/v1/metadata/x509/")) {
      return new Response(JSON.stringify({ [kid]: publicPem }), {
        status: 200,
        headers: { "content-type": "application/json", "cache-control": "max-age=3600" }
      });
    }
    return originalFetch(input, init);
  }) as typeof fetch;

  const { server, baseUrl } = await startEphemeralServer();
  const { serverAuthGovernance } = await import("../../server/authGovernance");
  const { serverJambEngine } = await import("../../server/jambEngine");
  const { serverWaecEngine } = await import("../../server/waecEngine");
  const { serverSourcingRegistry } = await import("../../server/sourcingRegistry");

  serverAuthGovernance.resetForTesting();
  serverAuthGovernance.setTestFirebaseCerts({ [kid]: publicPem });
  serverJambEngine.resetForTesting();
  serverWaecEngine.resetStateForTesting();
  serverSourcingRegistry.resetForTesting();

  serverJambEngine.setPersistencePathForTesting(jambStatePath);
  serverWaecEngine.setPersistencePathForTesting(waecStatePath);
  serverSourcingRegistry.setPersistencePathForTesting(sourcingStatePath);

  try {
    console.log("🚀 Running Master Implementation Directive Verification (Suites A–E)...");

    const teacherAuth = await createFirebaseSessionToken(
      baseUrl,
      privatePem,
      kid,
      "babatunde.ojo@moos.academy",
      "uid-master-teacher",
      "Babatunde Ojo",
      "teacher"
    );
    const learnerAAuth = await createFirebaseSessionToken(
      baseUrl,
      privatePem,
      kid,
      "master.studentA@moos.academy",
      "uid-master-studentA",
      "Student Alpha",
      "learner"
    );
    const learnerBAuth = await createFirebaseSessionToken(
      baseUrl,
      privatePem,
      kid,
      "master.studentB@moos.academy",
      "uid-master-studentB",
      "Student Beta",
      "learner"
    );

    const teacherHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${teacherAuth.sessionToken}`
    };
    const learnerAHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${learnerAAuth.sessionToken}`
    };
    const learnerBHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${learnerBAuth.sessionToken}`
    };

    // =========================================================================
    // SUITE A: 2SURE CATALOG, AUTHORISED JSON/CSV IMPORT, QUARANTINE & DUPLICATES
    // =========================================================================
    console.log("  • Suite A: 2sure Catalog & Authorised Past-Question Sourcing...");
    const catRes = await originalFetch(`${baseUrl}/api/sourcing/catalog`, { headers: teacherHeaders });
    assert.equal(catRes.status, 200);
    const catBody = await catRes.json();
    const twoSure = catBody.sources.find((c: any) => c.sourceId === "src-2sure-pq-reference");
    assert(twoSure, "Catalog must document 2sure P/Q reference assessment");
    assert.equal(twoSure.apiExportAvailable, false, "2sure must honestly report no public API/export");

    // A2. JSON import into JAMB as pending_rights + duplicate + bad row rejection
    const uniqueStemJamb = `A particle accelerates uniformly from 4 m/s to 20 m/s in 4 seconds; find acceleration ${Date.now()}.`;
    const jambImportRes = await originalFetch(`${baseUrl}/api/sourcing/import`, {
      method: "POST",
      headers: teacherHeaders,
      body: JSON.stringify({
        targetBank: "jamb",
        sourceName: "Verified Physics Curriculum Team",
        sourceFormat: "json",
        sourceReference: "MOOS Physics Authoring Batch 2026-Q1",
        permissionStatus: "pending_rights",
        items: [
          {
            subject: "physics",
            topic: "Motion, Kinematics & Vectors",
            subtopic: "Uniform Acceleration",
            difficulty: "medium",
            stem: uniqueStemJamb,
            options: { A: "2 m/s^2", B: "4 m/s^2", C: "6 m/s^2", D: "8 m/s^2" },
            correctAnswer: "B",
            explanation: "a = (v - u)/t = (20 - 4)/4 = 4 m/s^2.",
            underlyingConcept: "Constant acceleration formula v = u + at",
            classification: "licensed",
            examYear: 2018
          },
          // Intra-batch duplicate of item 1
          {
            subject: "physics",
            topic: "Motion, Kinematics & Vectors",
            stem: uniqueStemJamb,
            options: { A: "2 m/s^2", B: "4 m/s^2", C: "6 m/s^2", D: "8 m/s^2" },
            correctAnswer: "B",
            explanation: "Duplicate test stem",
            classification: "original"
          },
          // Invalid answer key + fabricated year on original
          {
            subject: "physics",
            topic: "Motion, Kinematics & Vectors",
            stem: "Invalid answer key test question stem here",
            options: { A: "1", B: "2", C: "3", D: "4" },
            correctAnswer: "Z",
            explanation: "Bad key",
            classification: "original",
            examYear: 2019
          }
        ]
      })
    });
    assert.equal(jambImportRes.status, 201);
    const jambImportBody = await jambImportRes.json();
    assert.equal(jambImportBody.batch.importedCount, 1);
    assert.equal(jambImportBody.batch.duplicateCount, 1);
    assert.equal(jambImportBody.batch.rejectedCount, 1);
    assert.equal(jambImportBody.summary.importedCount, 1);
    const jambBatchId = jambImportBody.batch.batchId;
    const importedJambQId = jambImportBody.batch.importedQuestionIds[0];

    // Confirm quarantined draft cannot be approved before verifying rights
    const blockedApproveRes = await originalFetch(
      `${baseUrl}/api/sourcing/batches/${encodeURIComponent(jambBatchId)}/approve-items`,
      { method: "PATCH", headers: teacherHeaders, body: JSON.stringify({}) }
    );
    assert.equal(blockedApproveRes.status, 400, "Must block live approval before rights verification");

    // Verify batch rights + approve
    const verifyRes = await originalFetch(
      `${baseUrl}/api/sourcing/batches/${encodeURIComponent(jambBatchId)}/verify-rights`,
      {
        method: "PATCH",
        headers: teacherHeaders,
        body: JSON.stringify({
          permissionStatus: "verified",
          licenseReference: "LIC-MOOS-2026-PHY-01"
        })
      }
    );
    assert.equal(verifyRes.status, 200);

    const approveBatchRes = await originalFetch(
      `${baseUrl}/api/sourcing/batches/${encodeURIComponent(jambBatchId)}/approve-items`,
      { method: "PATCH", headers: teacherHeaders, body: JSON.stringify({}) }
    );
    assert.equal(approveBatchRes.status, 200);
    const approveBatchBody = await approveBatchRes.json();
    assert.equal(approveBatchBody.approvedCount, 1);

    // A3. CSV import into WAEC bank with verified rights
    const uniqueStemWaec = `Solve the WAEC discriminant equation 2x^2 - 8x + k = 0 for equal roots (${Date.now()}).`;
    const csvText = [
      "subject,topicId,topic,subtopic,difficulty,questionFormat,stem,optionA,optionB,optionC,optionD,correctAnswer,explanation,underlyingConcept,classification",
      `mathematics,mth-quadratics-inequalities,"Quadratic Equations, Discriminants & Inequalities",Discriminant Conditions,standard,objective_mcq,"${uniqueStemWaec}",4,8,12,16,B,"Set (-8)^2 - 4(2)(k) = 0 -> 64 = 8k -> k = 8.",Discriminant b^2 - 4ac = 0,independent_waec_style`
    ].join("\n");

    const waecImportRes = await originalFetch(`${baseUrl}/api/sourcing/import`, {
      method: "POST",
      headers: teacherHeaders,
      body: JSON.stringify({
        targetBank: "waec",
        sourceName: "MOOS WAEC Editorial Board",
        sourceFormat: "csv",
        sourceReference: "WAEC-MTH-CSV-2026",
        licenseReference: "MOOS-ORIGINAL-2026",
        permissionStatus: "verified",
        csvText
      })
    });
    assert.equal(waecImportRes.status, 201);
    const waecImportBody = await waecImportRes.json();
    assert.equal(waecImportBody.batch.importedCount, 1);
    assert.equal(waecImportBody.summary.importedCount, 1);
    const waecBatchId = waecImportBody.batch.batchId;

    // Learner cannot see quarantined WAEC item until teacher approves
    const waecPracBefore = await originalFetch(
      `${baseUrl}/api/waec/practice/questions?subject=mathematics&limit=100`,
      { headers: learnerAHeaders }
    );
    const waecPracBeforeBody = await waecPracBefore.json();
    assert(
      !waecPracBeforeBody.questions.some((q: any) => q.stem === uniqueStemWaec),
      "Quarantined WAEC draft must not leak to learners before approval"
    );

    const waecApproveRes = await originalFetch(
      `${baseUrl}/api/sourcing/batches/${encodeURIComponent(waecBatchId)}/approve-items`,
      { method: "PATCH", headers: teacherHeaders, body: JSON.stringify({}) }
    );
    assert.equal(waecApproveRes.status, 200);

    const waecPracAfter = await originalFetch(
      `${baseUrl}/api/waec/practice/questions?subject=mathematics&limit=100`,
      { headers: learnerAHeaders }
    );
    const waecPracAfterBody = await waecPracAfter.json();
    assert(
      waecPracAfterBody.questions.some((q: any) => q.stem === uniqueStemWaec),
      "Approved sourced WAEC item must become accessible to learners"
    );

    // =========================================================================
    // SUITE B: JAMB CBT ENGINE ENHANCEMENT & REGRESSION INTEGRITY
    // =========================================================================
    console.log("  • Suite B: JAMB CBT Engine Packs, Year/Type Filters & 180-Q Mode B...");
    const packsRes = await originalFetch(`${baseUrl}/api/jamb/packs`, { headers: learnerAHeaders });
    assert.equal(packsRes.status, 200);
    const packsBody = await packsRes.json();
    assert.equal(packsBody.packs.length, 9, "JAMB must preserve all 9 UTME subjects");

    const jambYearPracticeRes = await originalFetch(`${baseUrl}/api/jamb/practice/start`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "physics",
        count: 10,
        questionType: "licensed",
        examYear: 2018
      })
    });
    assert.equal(jambYearPracticeRes.status, 200);
    const jambYearPracticeBody = await jambYearPracticeRes.json();
    assert(
      jambYearPracticeBody.questions.some((q: any) => q.questionId === importedJambQId && q.examYear === 2018),
      "Approved 2018 licensed JAMB item must be returned by examYear & questionType filter"
    );

    // Full 180-Q Mode B Exam Start + Submit
    const jambExamStartRes = await originalFetch(`${baseUrl}/api/jamb/exam/start`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({ electives: ["mathematics", "physics", "chemistry"] })
    });
    assert.equal(jambExamStartRes.status, 201);
    const jambExamStartBody = await jambExamStartRes.json();
    const totalJambQ = Object.values(jambExamStartBody.examSession.questionsBySubject).reduce(
      (sum: number, arr: any) => sum + arr.length,
      0
    );
    assert.equal(totalJambQ, 180, "Mode B UTME exam must still deliver 180 questions (60+40+40+40)");

    const jambSubmitRes = await originalFetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(jambExamStartBody.examSession.sessionId)}/submit`,
      {
        method: "POST",
        headers: learnerAHeaders,
        body: JSON.stringify({
          answers: {},
          flaggedQuestionIds: [],
          submissionIdempotencyKey: `idem-master-${Date.now()}`
        })
      }
    );
    assert.equal(jambSubmitRes.status, 200);
    const jambSubmitBody = await jambSubmitRes.json();
    assert.equal(jambSubmitBody.result.maxTotalScore, 400);

    // =========================================================================
    // SUITE C: WAEC SS3 MASTERY HIERARCHY, REMEDIATION, ANALYTICS & ASSIGNMENTS
    // =========================================================================
    console.log("  • Suite C: WAEC SS3 Hierarchy, Mastery Tiers, Distinct Remediation, Teacher Analytics & Persistence...");
    const sylRes = await originalFetch(`${baseUrl}/api/waec/syllabus`, { headers: learnerAHeaders });
    assert.equal(sylRes.status, 200);
    const sylBody = await sylRes.json();
    for (const subj of sylBody.subjects.filter((s: any) => s.trackType !== "textbook_mastery")) {
      assert(subj.paperPresets.some((p: any) => p.questionFormat === "mixed"), `${subj.id} must have cumulative preset`);
      for (const topic of subj.topics) {
        assert(topic.syllabusArea && topic.syllabusArea.length > 0, `${topic.topicId} must have syllabusArea`);
        assert(topic.nigerianContext && topic.nigerianContext.length > 10, `${topic.topicId} must have nigerianContext`);
      }
    }

    // Lesson completion alone must NEVER award mastery
    const lessonRes = await originalFetch(`${baseUrl}/api/waec/lessons/complete`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "mathematics",
        topicId: "mth-quadratics-inequalities",
        learningTimeSeconds: 90,
        completed: true
      })
    });
    assert.equal(lessonRes.status, 200);
    const lessonBody = await lessonRes.json();
    assert.equal(
      lessonBody.progress.topicMastery["mth-quadratics-inequalities"].masteryStatus,
      "learning",
      "Opening/completing a lesson must never mark topic mastered"
    );
    assert.equal(lessonBody.progress.lastAccessedTopicId, "mth-quadratics-inequalities");

    // Failed practice score triggers needs_remediation + Developing/Needs foundational support tier
    const mathsBankRes = await originalFetch(
      `${baseUrl}/api/waec/bank?subject=mathematics`,
      { headers: teacherHeaders }
    );
    const mathsBank = (await mathsBankRes.json()).questions.filter(
      (q: any) => q.topicId === "mth-quadratics-inequalities" && q.questionFormat === "objective_mcq" && q.reviewStatus === "approved" && q.active
    );
    assert(mathsBank.length >= 2, "Need at least 2 approved quadratics MCQs");

    const failPracRes = await originalFetch(`${baseUrl}/api/waec/practice/complete`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "mathematics",
        topicId: "mth-quadratics-inequalities",
        feedbackMode: "end_of_test",
        timeSpentSeconds: 60,
        responses: mathsBank.slice(0, 2).map((q: any) => ({
          questionId: q.questionId,
          answer: q.correctOption === "A" ? "B" : "A"
        }))
      })
    });
    assert.equal(failPracRes.status, 200);
    const failPracBody = await failPracRes.json();
    assert.equal(failPracBody.result.scorePercentage, 0);
    const tmAfterFail = failPracBody.result.updatedProgress.topicMastery["mth-quadratics-inequalities"];
    assert.equal(tmAfterFail.masteryStatus, "needs_remediation");
    assert.equal(tmAfterFail.masteryBand.bandId, "needs_foundational_support");
    assert(tmAfterFail.masteryBand.disclaimer.includes("not official WAEC grades"));

    // Remediation generation must produce distinct supplementary practice stems (never identical to original missed stem)
    const remediateRes = await originalFetch(`${baseUrl}/api/waec/remediate`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "mathematics",
        topicId: "mth-quadratics-inequalities",
        missedQuestions: [{ questionId: mathsBank[0].questionId, chosenAnswer: "A" }]
      })
    });
    assert.equal(remediateRes.status, 200);
    const remBody = (await remediateRes.json()).remediation;
    assert(remBody.remediationExercises.length >= 1);
    for (const ex of remBody.remediationExercises) {
      assert.notEqual(ex.stem.trim(), mathsBank[0].stem.trim(), "Remediation drill must not repeat identical missed stem");
      assert.equal(ex.isAiGenerated, true);
      assert.equal(ex.examYear, null);
    }

    // Complete remediation -> reassessment -> weaknessResolved === true & mastered
    const remCompleteRes = await originalFetch(`${baseUrl}/api/waec/remediation/complete`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "mathematics",
        topicIds: ["mth-quadratics-inequalities"],
        learningTimeSeconds: 120
      })
    });
    assert.equal(remCompleteRes.status, 200);

    const passReassessRes = await originalFetch(`${baseUrl}/api/waec/reassessment`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        subject: "mathematics",
        topicId: "mth-quadratics-inequalities",
        feedbackMode: "immediate",
        timeSpentSeconds: 75,
        responses: mathsBank.slice(0, 2).map((q: any) => ({
          questionId: q.questionId,
          answer: q.correctOption
        }))
      })
    });
    assert.equal(passReassessRes.status, 200);
    const passBody = await passReassessRes.json();
    const tmMastered = passBody.result.updatedProgress.topicMastery["mth-quadratics-inequalities"];
    assert.equal(tmMastered.masteryStatus, "mastered");
    assert.equal(tmMastered.weaknessResolved, true);
    assert.equal(tmMastered.masteryBand.bandId, "advanced_mastery");

    // Teacher cohort analytics + assign learning unit + recommend remediation
    const cohortRes = await originalFetch(`${baseUrl}/api/waec/teacher/analytics`, { headers: teacherHeaders });
    assert.equal(cohortRes.status, 200);
    const cohortBody = (await cohortRes.json()).analytics;
    assert(cohortBody.totalTrackedLearners >= 1);
    assert(cohortBody.learnerRows.some((r: any) => r.accountEmail === learnerAAuth.email));

    const assignRes = await originalFetch(`${baseUrl}/api/waec/assignments`, {
      method: "POST",
      headers: teacherHeaders,
      body: JSON.stringify({
        studentEmail: learnerAAuth.email,
        subject: "physics",
        topicId: "phy-waves-optics",
        kind: "remediation",
        note: "Review Snell's Law critical angle worked example"
      })
    });
    assert.equal(assignRes.status, 201);
    const assignmentId = (await assignRes.json()).assignment.assignmentId;

    // StudentAlpha views & completes assigned remediation
    const listAssignARes = await originalFetch(`${baseUrl}/api/waec/assignments`, { headers: learnerAHeaders });
    assert.equal(listAssignARes.status, 200);
    const listAssignABody = await listAssignARes.json();
    assert(listAssignABody.assignments.some((a: any) => a.assignmentId === assignmentId));

    const completeAssignRes = await originalFetch(
      `${baseUrl}/api/waec/assignments/${encodeURIComponent(assignmentId)}`,
      {
        method: "PATCH",
        headers: learnerAHeaders,
        body: JSON.stringify({ status: "completed" })
      }
    );
    assert.equal(completeAssignRes.status, 200);
    assert.equal((await completeAssignRes.json()).assignment.status, "completed");

    // Persistence verification across restart reload
    serverSourcingRegistry.simulateRestartReloadForTesting();
    serverJambEngine.simulateRestartReloadForTesting();
    serverWaecEngine.simulateRestartReloadForTesting();

    const batchesAfterReload = await originalFetch(`${baseUrl}/api/sourcing/batches`, { headers: teacherHeaders });
    const batchesAfterBody = await batchesAfterReload.json();
    assert(batchesAfterBody.batches.some((b: any) => b.batchId === jambBatchId));
    assert(batchesAfterBody.batches.some((b: any) => b.batchId === waecBatchId));

    const assignAfterReload = await originalFetch(`${baseUrl}/api/waec/assignments`, { headers: learnerAHeaders });
    const assignAfterBody = await assignAfterReload.json();
    const persistedAssignment = assignAfterBody.assignments.find((a: any) => a.assignmentId === assignmentId);
    assert.equal(persistedAssignment?.status, "completed");

    // =========================================================================
    // SUITE D: SECURITY, RBAC & CROSS-STUDENT ISOLATION
    // =========================================================================
    console.log("  • Suite D: Unauthenticated, Learner-to-Staff & Cross-Student Isolation (401/403)...");
    const unauthSourcing = await originalFetch(`${baseUrl}/api/sourcing/batches`);
    assert.equal(unauthSourcing.status, 401);

    const learnerToSourcing = await originalFetch(`${baseUrl}/api/sourcing/import`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({ targetBank: "jamb", items: [] })
    });
    assert.equal(learnerToSourcing.status, 403);

    const learnerToAnalytics = await originalFetch(`${baseUrl}/api/waec/teacher/analytics`, {
      headers: learnerAHeaders
    });
    assert.equal(learnerToAnalytics.status, 403);

    const learnerToAssign = await originalFetch(`${baseUrl}/api/waec/assignments`, {
      method: "POST",
      headers: learnerAHeaders,
      body: JSON.stringify({
        studentEmail: learnerBAuth.email,
        subject: "mathematics",
        topicId: "mth-circle-theorems"
      })
    });
    assert.equal(learnerToAssign.status, 403);

    // Cross-student isolation: learnerB cannot view or update learnerA's assignment
    const crossStudentRead = await originalFetch(
      `${baseUrl}/api/waec/assignments?studentEmail=${encodeURIComponent(learnerAAuth.email)}`,
      { headers: learnerBHeaders }
    );
    assert.equal(crossStudentRead.status, 403);

    const crossStudentPatch = await originalFetch(
      `${baseUrl}/api/waec/assignments/${encodeURIComponent(assignmentId)}`,
      {
        method: "PATCH",
        headers: learnerBHeaders,
        body: JSON.stringify({ status: "in_progress" })
      }
    );
    assert.equal(crossStudentPatch.status, 403);

    // =========================================================================
    // SUITE E: FLASHCARD / REGRESSION CHECK
    // =========================================================================
    console.log("  • Suite E: Spaced Flashcard & Progress Integrity Regression...");
    const fcRes = await originalFetch(`${baseUrl}/api/waec/flashcards?subject=mathematics`, {
      headers: learnerAHeaders
    });
    assert.equal(fcRes.status, 200);
    const fcBody = await fcRes.json();
    assert(fcBody.flashcards.length > 0);

    console.log("✅ ALL SUITES (A–E) OF MASTER IMPLEMENTATION DIRECTIVE PASSED!");
  } finally {
    globalThis.fetch = originalFetch;
    server.close();
    serverAuthGovernance.setTestFirebaseCerts(null);
    serverAuthGovernance.resetForTesting();
    serverSourcingRegistry.resetForTesting();
    serverJambEngine.resetForTesting();
    serverWaecEngine.resetStateForTesting();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

runTests().catch((err) => {
  console.error("❌ Master Directive Test Failed:", err);
  process.exit(1);
});
