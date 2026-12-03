/**
 * MOOS ACADEMY — WAEC SS3 MASTERY UNITS ENHANCEMENT VERIFICATION SUITE
 *
 * Tests all core functional, academic, licensing, timed exam, AI remediation,
 * strict mastery gating, spaced revision, and RBAC invariants:
 *  1. Priority 5-subject syllabus & 20 topics (Mathematics, English Language, Physics, Chemistry, Biology)
 *  2. Content governance & publication gate:
 *     - independent_waec_style items strictly enforce examYear = null
 *     - draft (waec-qa-draft-1) & pending_rights (waec-qa-pending-rights-1) blocked from learner access
 *     - approving pending_rights item rejected 400 until permissionStatus === "verified"
 *     - dynamic subject/question authoring & Jaccard duplicate check (409 Conflict)
 *  3. Subject/Topic practice filters (objective_mcq, structured_theory, difficulty, misconceptionTag,
 *     bookmarkedOnly, previouslyIncorrectOnly) + theory keyword marking-scheme rubric grading
 *  4. Timed WAEC CBT exam: answer-key stripping during active session, server autosave,
 *     idempotent submission replay, real deadline auto-submission, topic breakdown & examHistory
 *  5. AI-Powered Remediation (/api/waec/remediate): misconception analysis, simpler lesson,
 *     explicitly badged "AI-Generated Remediation Practice (Unverified Simulation)" with examYear: null
 *  6. Strict Mastery & Cross-Account Security:
 *     - Lesson completion NEVER grants "mastered" (remains "learning")
 *     - Score < 80% triggers "needs_remediation"
 *     - Reassessment >= 80% BEFORE completing remediation stays "needs_remediation"
 *     - Completing remediation -> "reassessment_pending"; reassessment >= 80% unlocks "mastered"
 *     - Configurable mastery threshold (e.g. 70% / 85%) & 401/403 cross-account/staff boundaries
 *  7. Flashcard SM-2 spaced repetition scheduling & error reporting / Teacher Studio triage
 */

import { strict as assert } from "assert";
import crypto from "crypto";
import type { Server } from "http";
import {
  ALL_INITIAL_WAEC_QUESTIONS,
  WAEC_FLASHCARDS,
  WAEC_INITIAL_SUBJECTS
} from "../data/waec";
import type {
  WaecExamResult,
  WaecExamSession,
  WaecLearnerProgress,
  WaecPracticeResult,
  WaecQuestionRecord,
  WaecRemediationPackage
} from "../types/waecSs3";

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
    body: JSON.stringify({ idToken, requestedRole })
  });
  const body = (await res.json()) as {
    isAllowed?: boolean;
    serverVerificationToken?: string;
    session?: { email: string };
  };
  assert.strictEqual(res.status, 200, `Expected 200 creating session for ${email}`);
  assert.ok(body.isAllowed && body.serverVerificationToken && body.session, `Session token missing for ${email}`);
  return { sessionToken: body.serverVerificationToken, email: body.session.email };
}

export async function runWaecSs3MasteryTests(): Promise<{ passed: boolean }> {
  let checksPassed = 0;
  function pass(label: string) {
    checksPassed++;
    console.log(`  ✅ [PASS] ${label}`);
  }

  console.log("==========================================================================");
  console.log("📚 MOOS ACADEMY — WAEC SS3 MASTERY UNITS ENHANCEMENT VERIFICATION");
  console.log("==========================================================================\n");

  process.env.MOOS_SKIP_AUTO_LISTEN = "true";
  process.env.NODE_ENV = "test";

  const [{ serverAuthGovernance }, { serverWaecEngine }] = await Promise.all([
    import("../../server/authGovernance"),
    import("../../server/waecEngine")
  ]);

  serverAuthGovernance.resetForTesting();
  serverWaecEngine.resetStateForTesting();

  // -------------------------------------------------------------------------
  // 1. Syllabus & Question Bank Structure Validation
  // -------------------------------------------------------------------------
  assert.strictEqual(WAEC_INITIAL_SUBJECTS.length, 5, "Must include all 5 priority WAEC subjects");
  const expectedSubjects = ["mathematics", "english_language", "physics", "chemistry", "biology"];
  for (const sId of expectedSubjects) {
    assert.ok(
      WAEC_INITIAL_SUBJECTS.some((s) => s.id === sId),
      `Priority WAEC subject '${sId}' must exist`
    );
  }
  const totalTopics = WAEC_INITIAL_SUBJECTS.reduce((sum, s) => sum + s.topics.length, 0);
  assert.strictEqual(totalTopics, 20, `Expected 20 initial WAEC topics (4 per subject), got ${totalTopics}`);

  const eligibleInitial = ALL_INITIAL_WAEC_QUESTIONS.filter((q) => serverWaecEngine.isEligibleForLearner(q));
  assert.strictEqual(eligibleInitial.length, 60, `Expected 60 eligible initial questions, got ${eligibleInitial.length}`);
  assert.ok(WAEC_FLASHCARDS.length >= 40, `Expected >=40 flashcards, got ${WAEC_FLASHCARDS.length}`);

  for (const q of eligibleInitial) {
    if (q.classification === "independent_waec_style") {
      assert.strictEqual(
        q.examYear,
        null,
        `Independent WAEC-style item ${q.questionId} must carry examYear: null`
      );
    }
  }
  assert.ok(
    ALL_INITIAL_WAEC_QUESTIONS.some((q) => q.questionId === "waec-qa-draft-1"),
    "Draft QA fixture must exist in initial bank"
  );
  assert.ok(
    ALL_INITIAL_WAEC_QUESTIONS.some((q) => q.questionId === "waec-qa-pending-rights-1"),
    "Pending-rights QA fixture must exist in initial bank"
  );
  pass("Verified 5 priority WAEC subjects, 20 topics, 60 verified questions (examYear: null), 40 flashcards, and 2 QA fixtures.");

  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" }
  });
  const testKid = "waec-test-rsa-001";
  const { server, baseUrl } = await startEphemeralServer();

  try {
    serverAuthGovernance.setTestFirebaseCerts({ [testKid]: publicKey });

    const learnerA = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "waec.learner.a@moos.test",
      "uid-waec-learner-a",
      "Zainab Musa",
      "learner"
    );
    const learnerB = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "waec.learner.b@moos.test",
      "uid-waec-learner-b",
      "Emeka Nwosu",
      "learner"
    );
    const teacher = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "babatunde.ojo@moos.academy",
      "uid-waec-teacher",
      "Babatunde Ojo",
      "teacher"
    );

    const authHeader = (token: string) => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    });

    // -----------------------------------------------------------------------
    // 2. Auth, RBAC, Content Governance & Publication Gate
    // -----------------------------------------------------------------------
    const unauthSyllabus = await fetch(`${baseUrl}/api/waec/syllabus`);
    assert.strictEqual(unauthSyllabus.status, 401, "Unauthenticated /api/waec/syllabus must reject 401");

    const crossProgressRes = await fetch(
      `${baseUrl}/api/waec/progress/${encodeURIComponent(learnerA.email)}`,
      { headers: authHeader(learnerB.sessionToken) }
    );
    assert.strictEqual(crossProgressRes.status, 403, "Cross-account /api/waec/progress/:email must reject 403");

    const learnerBankRes = await fetch(`${baseUrl}/api/waec/bank`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(learnerBankRes.status, 403, "Learner must receive 403 on GET /api/waec/bank");

    // Syllabus endpoint succeeds for learner
    const sylRes = await fetch(`${baseUrl}/api/waec/syllabus`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(sylRes.status, 200);
    const sylBody = (await sylRes.json()) as {
      subjects: Array<{ id: string; topics: Array<{ topicId: string }> }>;
      totalPublishedQuestions: number;
    };
    assert.strictEqual(sylBody.subjects.length, 5);
    assert.strictEqual(sylBody.totalPublishedQuestions, 60);

    // Practice endpoint MUST NEVER return draft or pending_rights QA fixtures
    const allPracRes = await fetch(`${baseUrl}/api/waec/practice/questions`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(allPracRes.status, 200);
    const allPracBody = (await allPracRes.json()) as { questions: WaecQuestionRecord[]; totalMatched: number };
    assert.strictEqual(allPracBody.totalMatched, 60);
    assert.ok(
      !allPracBody.questions.some(
        (q) => q.questionId === "waec-qa-draft-1" || q.questionId === "waec-qa-pending-rights-1"
      ),
      "Unpublished or pending-rights items must NEVER appear in learner practice"
    );

    // Staff attempting to approve pending_rights item directly MUST fail with 400
    const badApproveRes = await fetch(
      `${baseUrl}/api/waec/bank/waec-qa-pending-rights-1/review`,
      {
        method: "PATCH",
        headers: authHeader(teacher.sessionToken),
        body: JSON.stringify({ reviewStatus: "approved", active: true })
      }
    );
    assert.strictEqual(
      badApproveRes.status,
      400,
      "Approving item with permissionStatus='pending_rights' must fail 400"
    );

    // Staff rejecting independent_waec_style item that carries fabricated examYear
    const badYearAuthorRes = await fetch(`${baseUrl}/api/waec/bank`, {
      method: "POST",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({
        subject: "economics",
        topicId: "eco-elasticity",
        topic: "Elasticity of Demand",
        questionFormat: "objective_mcq",
        classification: "independent_waec_style",
        examYear: 2018, // Wait: engine coerces independent_waec_style examYear to null on create!
        options: { A: "1.5", B: "0.5", C: "2.0", D: "0.2" },
        correctOption: "A",
        stem: "Calculate the price elasticity of demand when price rises by 10% and quantity falls by 15%.",
        permissionStatus: "verified",
        reviewStatus: "approved",
        active: true
      })
    });
    assert.strictEqual(badYearAuthorRes.status, 201, "Dynamic subject creation succeeds with 201");
    const dynamicCreated = (await badYearAuthorRes.json()) as { question: WaecQuestionRecord };
    assert.strictEqual(
      dynamicCreated.question.examYear,
      null,
      "Server must enforce examYear = null on independent_waec_style regardless of input"
    );

    // Duplicate detection returns 409 on near-identical stem
    const dupRes = await fetch(`${baseUrl}/api/waec/bank`, {
      method: "POST",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({
        subject: "economics",
        topicId: "eco-elasticity",
        topic: "Elasticity of Demand",
        questionFormat: "objective_mcq",
        classification: "independent_waec_style",
        options: { A: "1.5", B: "0.5", C: "2.0", D: "0.2" },
        correctOption: "A",
        stem: "Calculate the price elasticity of demand when price rises by 10% and quantity falls by 15%.",
        permissionStatus: "verified"
      })
    });
    assert.strictEqual(dupRes.status, 409, "Near-identical stem must return 409 Conflict");

    // Dynamic subject 'economics' is now discoverable in syllabus overview
    const sylDynRes = await fetch(`${baseUrl}/api/waec/syllabus`, {
      headers: authHeader(learnerA.sessionToken)
    });
    const sylDynBody = (await sylDynRes.json()) as { subjects: Array<{ id: string }> };
    assert.ok(
      sylDynBody.subjects.some((s) => s.id === "economics"),
      "Dynamically authored subject 'economics' must appear in syllabus automatically"
    );
    pass("Verified 401/403 RBAC, unpublished/pending-rights exclusion, examYear=null enforcement, duplicate blocking (409), and dynamic subject expansion.");

    // -----------------------------------------------------------------------
    // 3. Practice Filters, Theory Rubric Grading, Bookmarks & Missed Queue
    // -----------------------------------------------------------------------
    const theoryFilterRes = await fetch(
      `${baseUrl}/api/waec/practice/questions?subject=mathematics&questionFormat=structured_theory`,
      { headers: authHeader(learnerA.sessionToken) }
    );
    assert.strictEqual(theoryFilterRes.status, 200);
    const theoryFilterBody = (await theoryFilterRes.json()) as { questions: WaecQuestionRecord[] };
    assert.ok(theoryFilterBody.questions.length >= 4, "Mathematics must have >=4 structured theory questions");
    assert.ok(
      theoryFilterBody.questions.every((q) => q.questionFormat === "structured_theory" && q.subject === "mathematics"),
      "Filtered items must match subject=mathematics & questionFormat=structured_theory"
    );

    const sampleTheory = theoryFilterBody.questions[0];
    const expectedKeywords = (sampleTheory.markingScheme || [])
      .flatMap((c) => c.expectedKeywords)
      .join(" ");

    // Bookmark the theory question
    const bmRes = await fetch(`${baseUrl}/api/waec/bookmarks/toggle`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ questionId: sampleTheory.questionId })
    });
    assert.strictEqual(bmRes.status, 200);
    const bmBody = (await bmRes.json()) as { bookmarked: boolean; bookmarkedQuestionIds: string[] };
    assert.strictEqual(bmBody.bookmarked, true);
    assert.ok(bmBody.bookmarkedQuestionIds.includes(sampleTheory.questionId));

    // Verify bookmarkedOnly=true filter
    const bmFilterRes = await fetch(
      `${baseUrl}/api/waec/practice/questions?bookmarkedOnly=true`,
      { headers: authHeader(learnerA.sessionToken) }
    );
    const bmFilterBody = (await bmFilterRes.json()) as { questions: WaecQuestionRecord[] };
    assert.strictEqual(bmFilterBody.questions.length, 1);
    assert.strictEqual(bmFilterBody.questions[0].questionId, sampleTheory.questionId);

    // Rubric evaluation: keyword-rich theory answer earns marks, blank earns 0
    const theoryPracticeRes = await fetch(`${baseUrl}/api/waec/practice/complete`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "mathematics",
        topicId: sampleTheory.topicId,
        timeSpentSeconds: 90,
        responses: [
          { questionId: sampleTheory.questionId, answer: expectedKeywords }
        ]
      })
    });
    assert.strictEqual(theoryPracticeRes.status, 200);
    const theoryPracBody = (await theoryPracticeRes.json()) as { result: WaecPracticeResult };
    assert.ok(theoryPracBody.result.earnedMarks > 0, "Matching rubric keywords must earn theory marks");
    assert.strictEqual(theoryPracBody.result.reviewItems[0].isCorrect, true);
    pass("Verified subject/format/bookmark filters and structured theory marking-scheme rubric grading.");

    // -----------------------------------------------------------------------
    // 4. Strict Mastery Gating (Lesson Completion != Mastery; Mandatory Remediation -> Reassessment)
    // -----------------------------------------------------------------------
    const physicsQuestionsRes = await fetch(
      `${baseUrl}/api/waec/practice/questions?subject=physics&topicId=phy-kinematics-projectiles`,
      { headers: authHeader(learnerA.sessionToken) }
    );
    const physicsQuestions = ((await physicsQuestionsRes.json()) as { questions: WaecQuestionRecord[] }).questions;
    const mcqPhysics = physicsQuestions.filter((q) => q.questionFormat === "objective_mcq");
    assert.ok(mcqPhysics.length >= 2, "Physics kinematics topic must have >=2 MCQ items");

    // Step 4a: Complete lesson -> MUST remain "learning", NEVER "mastered"
    const lessonRes = await fetch(`${baseUrl}/api/waec/lessons/complete`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicId: "phy-kinematics-projectiles",
        learningTimeSeconds: 180,
        completed: true
      })
    });
    assert.strictEqual(lessonRes.status, 200);
    const lessonBody = (await lessonRes.json()) as { topicMastery: { masteryStatus: string; lessonCompleted: boolean } };
    assert.strictEqual(lessonBody.topicMastery.lessonCompleted, true);
    assert.strictEqual(
      lessonBody.topicMastery.masteryStatus,
      "learning",
      "Completing a lesson MUST NEVER grant 'mastered' status"
    );

    // Step 4b: Fail practice (< 80%) -> MUST trigger "needs_remediation" and populate incorrectQuestionIds
    const wrongOptionFor = (q: WaecQuestionRecord) =>
      (["A", "B", "C", "D"] as const).find((opt) => opt !== q.correctOption) || "A";

    const failPracRes = await fetch(`${baseUrl}/api/waec/practice/complete`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicId: "phy-kinematics-projectiles",
        timeSpentSeconds: 60,
        responses: mcqPhysics.map((q) => ({
          questionId: q.questionId,
          answer: wrongOptionFor(q)
        }))
      })
    });
    assert.strictEqual(failPracRes.status, 200);
    const failPracBody = (await failPracRes.json()) as { result: WaecPracticeResult };
    assert.strictEqual(failPracBody.result.scorePercentage, 0);
    assert.strictEqual(failPracBody.result.passedThreshold, false);
    assert.strictEqual(
      failPracBody.result.updatedProgress.topicMastery["phy-kinematics-projectiles"].masteryStatus,
      "needs_remediation"
    );

    // Verify previouslyIncorrectOnly=true returns those missed items
    const missedFilterRes = await fetch(
      `${baseUrl}/api/waec/practice/questions?subject=physics&previouslyIncorrectOnly=true`,
      { headers: authHeader(learnerA.sessionToken) }
    );
    const missedFilterBody = (await missedFilterRes.json()) as { questions: WaecQuestionRecord[] };
    assert.strictEqual(missedFilterBody.questions.length, mcqPhysics.length);

    // Step 4c: Reassessment 100% BEFORE completing remediation MUST stay "needs_remediation"
    const prematureReassessRes = await fetch(`${baseUrl}/api/waec/reassessment`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicId: "phy-kinematics-projectiles",
        timeSpentSeconds: 45,
        responses: mcqPhysics.map((q) => ({
          questionId: q.questionId,
          answer: q.correctOption!
        }))
      })
    });
    assert.strictEqual(prematureReassessRes.status, 200);
    const prematureBody = (await prematureReassessRes.json()) as { result: WaecPracticeResult };
    assert.strictEqual(
      prematureBody.result.updatedProgress.topicMastery["phy-kinematics-projectiles"].masteryStatus,
      "needs_remediation",
      "Cannot bypass remediation via reassessment before completing remediation"
    );

    // Step 4d: AI Remediation generation (/api/waec/remediate)
    const remediateRes = await fetch(`${baseUrl}/api/waec/remediate`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicId: "phy-kinematics-projectiles",
        missedQuestions: mcqPhysics.map((q) => ({
          questionId: q.questionId,
          chosenAnswer: wrongOptionFor(q)
        }))
      })
    });
    assert.strictEqual(remediateRes.status, 200);
    const remediateBody = (await remediateRes.json()) as { remediation: WaecRemediationPackage };
    assert.ok(remediateBody.remediation.items.length >= 1, "Remediation must explain missed questions");
    assert.ok(remediateBody.remediation.items[0].simplerExplanatoryLesson.length > 10);
    assert.ok(remediateBody.remediation.remediationExercises.length >= 1);
    for (const ex of remediateBody.remediation.remediationExercises) {
      assert.strictEqual(
        ex.provenanceLabel,
        "AI-Generated Remediation Practice (Unverified Simulation)",
        "AI drills must carry explicit unverified simulation badge"
      );
      assert.strictEqual(ex.examYear, null, "AI drills must carry examYear: null");
    }

    // Step 4e: Complete remediation -> transitions to "reassessment_pending"
    const remCompleteRes = await fetch(`${baseUrl}/api/waec/remediation/complete`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicIds: ["phy-kinematics-projectiles"],
        learningTimeSeconds: 120
      })
    });
    assert.strictEqual(remCompleteRes.status, 200);
    const remCompleteBody = (await remCompleteRes.json()) as { progress: WaecLearnerProgress };
    assert.strictEqual(
      remCompleteBody.progress.topicMastery["phy-kinematics-projectiles"].masteryStatus,
      "reassessment_pending"
    );
    assert.strictEqual(remCompleteBody.progress.remediationsCompletedCount, 1);

    // Step 4f: Fresh reassessment >= 80% AFTER remediation -> unlocks "mastered"
    const passReassessRes = await fetch(`${baseUrl}/api/waec/reassessment`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topicId: "phy-kinematics-projectiles",
        timeSpentSeconds: 50,
        responses: mcqPhysics.map((q) => ({
          questionId: q.questionId,
          answer: q.correctOption!
        }))
      })
    });
    assert.strictEqual(passReassessRes.status, 200);
    const passReassessBody = (await passReassessRes.json()) as { result: WaecPracticeResult };
    const masteredRec = passReassessBody.result.updatedProgress.topicMastery["phy-kinematics-projectiles"];
    assert.strictEqual(masteredRec.masteryStatus, "mastered");
    assert.strictEqual(masteredRec.reassessmentPassed, true);
    assert.strictEqual(passReassessBody.result.updatedProgress.reassessmentsPassedCount, 1);

    // Configurable threshold update (e.g. 75%)
    const threshRes = await fetch(`${baseUrl}/api/waec/settings/threshold`, {
      method: "PATCH",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ masteryThresholdPct: 75 })
    });
    assert.strictEqual(threshRes.status, 200);
    const threshBody = (await threshRes.json()) as { masteryThresholdPct: number };
    assert.strictEqual(threshBody.masteryThresholdPct, 75);
    pass("Verified strict mastery gating (lesson!=mastery, mandatory remediation before reassessment), AI remediation provenance, and threshold config.");

    // -----------------------------------------------------------------------
    // 5. Timed Examination Simulation (Answer Stripping, Autosave, Deadline Expiry & Idempotency)
    // -----------------------------------------------------------------------
    const examStartRes = await fetch(`${baseUrl}/api/waec/exam/start`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        subject: "chemistry",
        questionFormat: "objective_mcq",
        questionCount: 4,
        durationMinutes: 15
      })
    });
    assert.strictEqual(examStartRes.status, 201);
    const examStartBody = (await examStartRes.json()) as { session: WaecExamSession };
    const session = examStartBody.session;
    assert.strictEqual(session.questions.length, 4);
    assert.strictEqual(session.status, "in_progress");

    // Verify answer keys and worked solutions are stripped from SanitizedWaecQuestion
    for (const sq of session.questions as unknown as Array<Record<string, unknown>>) {
      assert.strictEqual("correctOption" in sq, false, "correctOption MUST be stripped during active exam");
      assert.strictEqual("workedSolution" in sq, false, "workedSolution MUST be stripped during active exam");
    }

    // Learner B cannot read or modify Learner A's exam session (403)
    const crossExamRes = await fetch(`${baseUrl}/api/waec/exam/session/${session.sessionId}`, {
      headers: authHeader(learnerB.sessionToken)
    });
    assert.strictEqual(crossExamRes.status, 403, "Cross-account exam session access must reject 403");

    // Autosave answer & flag
    const firstQ = session.questions[0];
    const autosaveRes = await fetch(
      `${baseUrl}/api/waec/exam/session/${session.sessionId}/autosave`,
      {
        method: "PATCH",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({
          answers: { [firstQ.questionId]: "A" },
          flaggedQuestionIds: [firstQ.questionId]
        })
      }
    );
    assert.strictEqual(autosaveRes.status, 200);
    const autosaveBody = (await autosaveRes.json()) as { answeredCount: number };
    assert.strictEqual(autosaveBody.answeredCount, 1);

    // Submit exam + verify idempotent replay returns same resultId
    const idempotencyKey = `waec-idem-${crypto.randomUUID()}`;
    const submitRes = await fetch(
      `${baseUrl}/api/waec/exam/session/${session.sessionId}/submit`,
      {
        method: "POST",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({
          idempotencyKey,
          answers: { [firstQ.questionId]: "B" },
          flaggedQuestionIds: [firstQ.questionId]
        })
      }
    );
    assert.strictEqual(submitRes.status, 200);
    const submitBody = (await submitRes.json()) as { idempotentReplay: boolean; result: WaecExamResult };
    assert.strictEqual(submitBody.idempotentReplay, false);
    assert.ok(submitBody.result.topicBreakdown.length >= 1, "Exam result must include topicBreakdown");

    const replayRes = await fetch(
      `${baseUrl}/api/waec/exam/session/${session.sessionId}/submit`,
      {
        method: "POST",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({ idempotencyKey })
      }
    );
    assert.strictEqual(replayRes.status, 200);
    const replayBody = (await replayRes.json()) as { idempotentReplay: boolean; result: WaecExamResult };
    assert.strictEqual(replayBody.idempotentReplay, true);
    assert.strictEqual(replayBody.result.resultId, submitBody.result.resultId);

    // Real deadline expiry auto-submission test: force deadlineAt into the past
    const expireExamRes = await fetch(`${baseUrl}/api/waec/exam/start`, {
      method: "POST",
      headers: authHeader(learnerB.sessionToken),
      body: JSON.stringify({
        subject: "biology",
        questionFormat: "objective_mcq",
        questionCount: 2,
        durationMinutes: 5
      })
    });
    assert.strictEqual(expireExamRes.status, 201);
    const expireSession = ((await expireExamRes.json()) as { session: WaecExamSession }).session;
    // Simulate deadline expiry by adjusting internal session map via engine state inspection
    const internalSessions = (serverWaecEngine as unknown as {
      examSessions: Map<string, { deadlineAt: string }>;
    }).examSessions;
    const storedExpire = internalSessions.get(expireSession.sessionId);
    assert.ok(storedExpire);
    storedExpire.deadlineAt = new Date(Date.now() - 5000).toISOString();

    const expiredPollRes = await fetch(
      `${baseUrl}/api/waec/exam/session/${expireSession.sessionId}`,
      { headers: authHeader(learnerB.sessionToken) }
    );
    assert.strictEqual(expiredPollRes.status, 200);
    const expiredPollBody = (await expiredPollRes.json()) as {
      session: WaecExamSession;
      autoSubmittedResult: WaecExamResult | null;
    };
    assert.strictEqual(expiredPollBody.session.status, "expired_auto_submitted");
    assert.ok(expiredPollBody.autoSubmittedResult, "Expired session must automatically generate scored result");
    pass("Verified timed WAEC CBT exam: key stripping, autosave, cross-account 403, idempotent submit, and deadline auto-submit.");

    // -----------------------------------------------------------------------
    // 6. Flashcard SM-2 Spaced Revision & Question Error Reporting Triage
    // -----------------------------------------------------------------------
    const fcListRes = await fetch(`${baseUrl}/api/waec/flashcards?subject=mathematics`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(fcListRes.status, 200);
    const fcListBody = (await fcListRes.json()) as {
      flashcards: Array<{ cardId: string; isDue: boolean }>;
      dueCount: number;
    };
    assert.ok(fcListBody.flashcards.length >= 8, "Mathematics must have >=8 flashcards");
    const targetCardId = fcListBody.flashcards[0].cardId;

    const fcReviewRes = await fetch(`${baseUrl}/api/waec/flashcards/review`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ cardId: targetCardId, confidence: "easy" })
    });
    assert.strictEqual(fcReviewRes.status, 200);
    const fcReviewBody = (await fcReviewRes.json()) as {
      schedule: { cardId: string; intervalDays: number; nextReviewAt: string; lastConfidence: string };
    };
    assert.strictEqual(fcReviewBody.schedule.intervalDays, 4, "First 'easy' SM-2 review sets intervalDays = 4");
    assert.ok(Date.parse(fcReviewBody.schedule.nextReviewAt) > Date.now());

    // Learner reports question issue -> Teacher triages and resolves
    const reportRes = await fetch(`${baseUrl}/api/waec/reports`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        questionId: firstQ.questionId,
        issueType: "ambiguous_wording",
        description: "Please clarify units in option B."
      })
    });
    assert.strictEqual(reportRes.status, 201);
    const reportBody = (await reportRes.json()) as { report: { reportId: string; status: string } };
    assert.strictEqual(reportBody.report.status, "open");

    const learnerReportsBlocked = await fetch(`${baseUrl}/api/waec/reports`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(learnerReportsBlocked.status, 403, "Learner cannot list all moderation reports");

    const resolveRepRes = await fetch(
      `${baseUrl}/api/waec/reports/${reportBody.report.reportId}`,
      {
        method: "PATCH",
        headers: authHeader(teacher.sessionToken),
        body: JSON.stringify({ status: "resolved", resolutionNote: "Verified SI units in bank." })
      }
    );
    assert.strictEqual(resolveRepRes.status, 200);
    const resolvedRep = (await resolveRepRes.json()) as { report: { status: string; resolvedBy: string } };
    assert.strictEqual(resolvedRep.report.status, "resolved");
    assert.strictEqual(resolvedRep.report.resolvedBy, teacher.email);
    pass("Verified SM-2 flashcard spaced repetition scheduling and learner error reporting / Teacher triage.");

    console.log(`\n🎉 ALL ${checksPassed} WAEC SS3 MASTERY ENHANCEMENT CHECKS PASSED.`);
    return { passed: true };
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

if (process.argv[1]?.includes("waecSs3MasteryEnhancement.test")) {
  runWaecSs3MasteryTests()
    .then((r) => process.exit(r.passed ? 0 : 1))
    .catch((err) => {
      console.error("❌ WAEC SS3 Mastery Enhancement Suite Failed:", err);
      process.exit(1);
    });
}
