/**
 * MOOS ACADEMY — DIRECTIVE 004 JAMB UTME CBT ENGINE END-TO-END VERIFICATION
 *
 * Tests all core functional, academic, security, deadline, offline, and sync invariants:
 *  1. Original 9-subject UTME bank volumes (64 Use of English + 44x8 electives = 416) & syllabus mapping
 *  2. Unauthenticated 401 and strict RBAC 403 enforcement on staff & cross-account routes
 *  3. Teacher Studio authoring, Jaccard duplicate blocking (409), immutable versioning, and approval gate
 *  4. Mode B 180-question exam assembly (60+40+40+40), 7200s deadline clock, and answer-key stripping
 *  5. Server-side autosave, reload recovery, lock after submission (409), and idempotent submit
 *  6. Real wall-clock deadline expiry automatic server submission
 *  7. Exact S = (C / Q) * 100 grading across 400 marks labeled "MOOS Simulated Score"
 *  8. Practice Mode A completion, active-exam Socratic guard (403), and learner error reporting triage
 *  9. Offline subject packs, IndexedDB offline practice/exam (`offline_pending_sync`), and deduplicated reconnect sync
 */

import { strict as assert } from "assert";
import crypto from "crypto";
import type { Server } from "http";
import { serverAuthGovernance } from "../../server/authGovernance";
import { serverJambEngine } from "../../server/jambEngine";
import {
  ALL_INITIAL_JAMB_QUESTIONS,
  INITIAL_JAMB_BANK_BY_SUBJECT,
  JAMB_SUBJECTS,
  getJambSubjectSyllabusNodes
} from "../data/jamb";
import { emailAllowlistService } from "../services/emailAllowlistService";
import { jambOfflineDb } from "../services/jambOfflineDb";
import { jambService } from "../services/jambService";
import type { JambExamAutosaveSnapshot, JambSubjectId } from "../types/jambCbt";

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
): Promise<{ idToken: string; sessionToken: string; email: string }> {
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
    session?: { email: string; role: string };
  };
  assert.strictEqual(res.status, 200, `Expected 200 creating session for ${email}`);
  assert.ok(body.isAllowed && body.serverVerificationToken && body.session, `Session token missing for ${email}`);
  return { idToken, sessionToken: body.serverVerificationToken, email: body.session.email };
}

export async function runJambCbtEngineSuite(): Promise<{ passed: boolean }> {
  let checksPassed = 0;
  function pass(label: string) {
    checksPassed++;
    console.log(`  ✅ [PASS] ${label}`);
  }

  console.log("==========================================================================");
  console.log("🎓 MOOS ACADEMY — DIRECTIVE 004 JAMB UTME CBT ENGINE VERIFICATION");
  console.log("==========================================================================\n");

  serverAuthGovernance.resetForTesting();
  serverJambEngine.setPersistencePathForTesting(null);
  serverJambEngine.resetForTesting();
  jambOfflineDb.resetMemoryForTesting();

  // -------------------------------------------------------------------------
  // 1. Original UTME Question Bank Volume, Uniqueness & Syllabus Mapping
  // -------------------------------------------------------------------------
  assert.ok(ALL_INITIAL_JAMB_QUESTIONS.length >= 416, `Expected >=416 questions, got ${ALL_INITIAL_JAMB_QUESTIONS.length}`);
  const idSet = new Set(ALL_INITIAL_JAMB_QUESTIONS.map((q) => q.questionId));
  assert.strictEqual(idSet.size, ALL_INITIAL_JAMB_QUESTIONS.length, "All initial JAMB question IDs must be unique");
  assert.ok(INITIAL_JAMB_BANK_BY_SUBJECT.use_of_english.length >= 60, "Use of English must have >=60 items");

  for (const subj of JAMB_SUBJECTS) {
    const bank = INITIAL_JAMB_BANK_BY_SUBJECT[subj.id];
    const minReq = subj.id === "use_of_english" ? 60 : 40;
    assert.ok(bank.length >= minReq, `${subj.name} bank must have >=${minReq} items (has ${bank.length})`);
    const nodes = getJambSubjectSyllabusNodes(subj.id);
    const minNodes = subj.id === "use_of_english" ? 5 : 4;
    assert.ok(nodes.length >= minNodes, `${subj.name} must have >=${minNodes} syllabus topics`);
    const weightSum = nodes.reduce((s, n) => s + n.moosSamplingWeight, 0);
    assert.ok(Math.abs(weightSum - 1) < 0.02, `${subj.name} syllabus sampling weights must sum to 1.0 (got ${weightSum})`);
    for (const q of bank) {
      assert.strictEqual(q.reviewStatus, "approved");
      assert.strictEqual(q.active, true);
      assert.ok(["A", "B", "C", "D"].includes(q.correctAnswer), `Invalid key on ${q.questionId}`);
      assert.ok(q.syllabusReference.startsWith("JAMB-"), `Missing JAMB syllabus reference on ${q.questionId}`);
    }
  }
  pass(`Verified ${ALL_INITIAL_JAMB_QUESTIONS.length} original UTME questions across all ${JAMB_SUBJECTS.length} subjects.`);

  // Boot ephemeral Express server with RSA test key
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
    modulusLength: 2048,
    publicKeyEncoding: { type: "spki", format: "pem" },
    privateKeyEncoding: { type: "pkcs8", format: "pem" }
  });
  const testKid = "jamb-test-rsa-001";
  const { server, baseUrl } = await startEphemeralServer();

  try {
    serverAuthGovernance.setTestFirebaseCerts({ [testKid]: publicKey });

    const learnerA = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "learner.a.jamb@moos.test",
      "uid-jamb-learner-a",
      "Amina Bello",
      "learner"
    );
    const learnerB = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "learner.b.jamb@moos.test",
      "uid-jamb-learner-b",
      "Chidi Okafor",
      "learner"
    );
    const teacher = await createFirebaseSessionToken(
      baseUrl,
      privateKey,
      testKid,
      "babatunde.ojo@moos.academy",
      "uid-jamb-teacher",
      "Babatunde Ojo",
      "teacher"
    );

    const authHeader = (token: string) => ({
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    });

    // -----------------------------------------------------------------------
    // 2. Auth & RBAC Protections (401 unauthenticated, 403 ordinary learner)
    // -----------------------------------------------------------------------
    const unauthRes = await fetch(`${baseUrl}/api/jamb/exam/start`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ electives: ["mathematics", "physics", "chemistry"] })
    });
    assert.strictEqual(unauthRes.status, 401, "Unauthenticated /api/jamb/exam/start must reject 401");

    const learnerBankGet = await fetch(`${baseUrl}/api/jamb/bank`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(learnerBankGet.status, 403, "Learner must be rejected 403 from GET /api/jamb/bank");

    const learnerBankPost = await fetch(`${baseUrl}/api/jamb/bank`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ subject: "mathematics", question: "Unauthorized" })
    });
    assert.strictEqual(learnerBankPost.status, 403, "Learner must be rejected 403 from POST /api/jamb/bank");

    const crossAnalyticsRes = await fetch(
      `${baseUrl}/api/jamb/analytics/${encodeURIComponent(learnerA.email)}`,
      { headers: authHeader(learnerB.sessionToken) }
    );
    assert.strictEqual(crossAnalyticsRes.status, 403, "Cross-account analytics access must reject 403");
    pass("Enforced 401 unauthenticated and 403 RBAC/cross-account boundaries on /api/jamb/* routes.");

    // -----------------------------------------------------------------------
    // 3. Teacher Studio Bank Authoring, Duplicate Detection, Versioning & Approval Gate
    // -----------------------------------------------------------------------
    const uniqueStem = "A rare particle of mass 4.5 kg moves at 12 m/s along a frictionless Nigerian laboratory rail; find its kinetic energy in joules.";
    const createDraftRes = await fetch(`${baseUrl}/api/jamb/bank`, {
      method: "POST",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topic: "Mechanics & Motion",
        subtopic: "Work, Energy & Power",
        question: uniqueStem,
        options: { A: "162 J", B: "324 J", C: "54 J", D: "648 J" },
        correctAnswer: "B",
        explanation: "KE = 0.5 * m * v^2 = 0.5 * 4.5 * 144 = 324 J.",
        underlyingConcept: "Translational kinetic energy formula.",
        distractorReasons: {
          A: "Half of the true kinetic energy.",
          C: "Computes m * v without squaring v or taking half.",
          D: "Omits the 1/2 factor in 1/2 m v^2."
        },
        difficulty: "medium",
        syllabusReference: "JAMB-PHY-01"
      })
    });
    assert.strictEqual(createDraftRes.status, 201, "Teacher authoring new question must return 201");
    const createdBody = (await createDraftRes.json()) as { question: any };
    const draftId = createdBody.question.questionId;
    assert.strictEqual(createdBody.question.reviewStatus, "draft");
    assert.strictEqual(createdBody.question.version, 1);

    // Duplicate block test (409 Conflict)
    const dupRes = await fetch(`${baseUrl}/api/jamb/bank`, {
      method: "POST",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({
        subject: "physics",
        topic: "Mechanics & Motion",
        question: uniqueStem,
        options: { A: "162 J", B: "324 J", C: "54 J", D: "648 J" },
        correctAnswer: "B",
        explanation: "KE = 324 J."
      })
    });
    assert.strictEqual(dupRes.status, 409, "Near-identical duplicate stem must trigger 409 Conflict");

    // Verify unapproved draft NEVER appears in Mode A practice
    const pracCheckRes = await fetch(`${baseUrl}/api/jamb/practice/start`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ subject: "physics", topic: "Mechanics & Motion", count: 44 })
    });
    const pracCheckBody = (await pracCheckRes.json()) as { questions: any[] };
    assert.ok(
      !pracCheckBody.questions.some((q) => q.questionId === draftId),
      "Unapproved draft question must NEVER leak into Practice Mode"
    );

    // Edit creates version 2 & preserves history
    const editRes = await fetch(`${baseUrl}/api/jamb/bank/${encodeURIComponent(draftId)}`, {
      method: "PUT",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({
        question: `${uniqueStem} Express your answer cleanly in SI units.`,
        changeNote: "Clarified SI units wording"
      })
    });
    assert.strictEqual(editRes.status, 200);
    const editBody = (await editRes.json()) as { question: any };
    assert.strictEqual(editBody.question.version, 2);
    assert.strictEqual(editBody.question.versionHistory.length, 1);
    assert.strictEqual(editBody.question.versionHistory[0].version, 1);
    assert.strictEqual(editBody.question.reviewStatus, "draft", "Editing approved/draft item must require re-approval");

    // Approve & later verify toggle
    const approveRes = await fetch(`${baseUrl}/api/jamb/bank/${encodeURIComponent(draftId)}/review`, {
      method: "PATCH",
      headers: authHeader(teacher.sessionToken),
      body: JSON.stringify({ reviewStatus: "approved", active: true })
    });
    assert.strictEqual(approveRes.status, 200);
    const approveBody = (await approveRes.json()) as { question: any };
    assert.strictEqual(approveBody.question.reviewStatus, "approved");
    assert.strictEqual(approveBody.question.active, true);
    pass("Teacher Studio authoring, 409 duplicate blocking, versionHistory tracking, and approval gate verified.");

    // -----------------------------------------------------------------------
    // 4. Mode B Strict 180-Question Exam Start, Stripping & Practice-AI Guard
    // -----------------------------------------------------------------------
    const badComboRes = await fetch(`${baseUrl}/api/jamb/exam/start`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ electives: ["use_of_english", "mathematics", "physics"] })
    });
    assert.strictEqual(badComboRes.status, 400, "Selecting Use of English as an elective must fail 400");

    const startExamRes = await fetch(`${baseUrl}/api/jamb/exam/start`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({ electives: ["mathematics", "physics", "chemistry"] })
    });
    assert.strictEqual(startExamRes.status, 201, "Valid 4-subject UTME Mode B start must return 201");
    const startExamBody = (await startExamRes.json()) as { examSession: any; remainingMs: number };
    const sessionA = startExamBody.examSession;

    assert.strictEqual(sessionA.durationSeconds, 7200, "Standard UTME exam duration must be 7200s (120 mins)");
    assert.strictEqual(sessionA.subjects.length, 4);
    assert.strictEqual(sessionA.subjects[0].subject, "use_of_english");
    assert.strictEqual(sessionA.subjects[0].questionCount, 60);
    assert.strictEqual(sessionA.subjects[1].questionCount, 40);
    assert.strictEqual(sessionA.subjects[2].questionCount, 40);
    assert.strictEqual(sessionA.subjects[3].questionCount, 40);

    let totalExamItems = 0;
    for (const sAlloc of sessionA.subjects) {
      const qs = sessionA.questionsBySubject[sAlloc.subject] as any[];
      totalExamItems += qs.length;
      for (const q of qs) {
        assert.strictEqual("correctAnswer" in q, false, "correctAnswer MUST be stripped during active Mode B exam");
        assert.strictEqual("explanation" in q, false, "explanation MUST be stripped during active Mode B exam");
        assert.strictEqual("underlyingConcept" in q, false, "underlyingConcept MUST be stripped during active Mode B exam");
        assert.strictEqual("distractorReasons" in q, false, "distractorReasons MUST be stripped during active Mode B exam");
      }
    }
    assert.strictEqual(totalExamItems, 180, "Mode B UTME simulation must assemble exactly 180 questions");

    // Socratic practice endpoint blocks calls carrying activeExamSessionId
    const blockedAiRes = await fetch(`${baseUrl}/api/jamb/practice/socratic`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        activeExamSessionId: sessionA.sessionId,
        questionText: "Attempt bypass during exam"
      })
    });
    assert.strictEqual(blockedAiRes.status, 403, "Socratic AI must return 403 if activeExamSessionId is supplied");
    pass("Mode B 180-question (60+40+40+40) exam assembly, 7200s clock, answer-key stripping, and AI guard verified.");

    // -----------------------------------------------------------------------
    // 5. Autosave, Reload Recovery, Cross-Account Block & Idempotent Submit (400-Mark Grading)
    // -----------------------------------------------------------------------
    const sampleEngQ = sessionA.questionsBySubject.use_of_english[0].questionId;
    const sampleMthQ = sessionA.questionsBySubject.mathematics[0].questionId;

    const autosaveRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}/autosave`,
      {
        method: "PATCH",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({
          answers: { [sampleEngQ]: "A", [sampleMthQ]: "B" },
          flaggedQuestionIds: [sampleMthQ]
        })
      }
    );
    assert.strictEqual(autosaveRes.status, 200);

    // Reload simulation via GET /api/jamb/exam/active
    const activeReloadRes = await fetch(`${baseUrl}/api/jamb/exam/active`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(activeReloadRes.status, 200);
    const activeReloadBody = (await activeReloadRes.json()) as { examSession: any; remainingMs: number };
    assert.strictEqual(activeReloadBody.examSession.sessionId, sessionA.sessionId);
    assert.strictEqual(activeReloadBody.examSession.answers[sampleEngQ], "A");
    assert.strictEqual(activeReloadBody.examSession.answers[sampleMthQ], "B");
    assert.ok(activeReloadBody.remainingMs > 7000000 && activeReloadBody.remainingMs <= 7200000);

    // Learner B blocked from Learner A's exam session
    const crossGetRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}`,
      { headers: authHeader(learnerB.sessionToken) }
    );
    assert.strictEqual(crossGetRes.status, 403);

    const crossSubmitRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}/submit`,
      {
        method: "POST",
        headers: authHeader(learnerB.sessionToken),
        body: JSON.stringify({ answers: {} })
      }
    );
    assert.strictEqual(crossSubmitRes.status, 403);

    // Submit using true answer keys from ALL_INITIAL_JAMB_QUESTIONS to verify exact S=(C/Q)*100 calculation
    const bankById = new Map(ALL_INITIAL_JAMB_QUESTIONS.map((q) => [q.questionId, q]));
    const fullAnswers: Record<string, "A" | "B" | "C" | "D"> = {};
    for (const q of sessionA.questionsBySubject.use_of_english) {
      const ref = bankById.get(q.questionId);
      if (ref) fullAnswers[q.questionId] = ref.correctAnswer; // 60/60 => 100.00
    }
    // 20/40 on mathematics => 50.00
    sessionA.questionsBySubject.mathematics.slice(0, 20).forEach((q: any) => {
      const ref = bankById.get(q.questionId);
      if (ref) fullAnswers[q.questionId] = ref.correctAnswer;
    });
    // Remaining 20 wrong: intentionally pick wrong key
    sessionA.questionsBySubject.mathematics.slice(20).forEach((q: any) => {
      const ref = bankById.get(q.questionId);
      if (ref) fullAnswers[q.questionId] = ref.correctAnswer === "A" ? "B" : "A";
    });

    const idempKey = "idem-suite-exam-001";
    const submitRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}/submit`,
      {
        method: "POST",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({
          answers: fullAnswers,
          flaggedQuestionIds: [sampleMthQ],
          submissionIdempotencyKey: idempKey
        })
      }
    );
    assert.strictEqual(submitRes.status, 200);
    const submitBody = (await submitRes.json()) as { result: any; idempotentReplay?: boolean };
    assert.strictEqual(submitBody.result.scoreLabel, "MOOS Simulated Score");
    assert.strictEqual(submitBody.result.maxTotalScore, 400);
    assert.strictEqual(submitBody.result.totalScore, 150); // 100 (Eng) + 50 (Mth) + 0 + 0
    assert.strictEqual(submitBody.result.subjectScores[0].scaledScore, 100);
    assert.strictEqual(submitBody.result.subjectScores[1].scaledScore, 50);

    // Duplicate submit replay test
    const replayRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}/submit`,
      {
        method: "POST",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({ answers: fullAnswers, submissionIdempotencyKey: idempKey })
      }
    );
    assert.strictEqual(replayRes.status, 200);
    const replayBody = (await replayRes.json()) as { idempotentReplay?: boolean; result: any };
    assert.strictEqual(replayBody.idempotentReplay, true, "Duplicate submission must return idempotentReplay: true");
    assert.strictEqual(replayBody.result.resultId, submitBody.result.resultId);

    // Autosave after submit must lock 409
    const postSubmitSave = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(sessionA.sessionId)}/autosave`,
      {
        method: "PATCH",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({ answers: { [sampleEngQ]: "D" } })
      }
    );
    assert.strictEqual(postSubmitSave.status, 409, "Submitted exam must lock 409 against late answer writes");
    pass("Autosave, active reload recovery, cross-account 403 block, 400-mark formula, idempotent submit & 409 lock verified.");

    // -----------------------------------------------------------------------
    // 6. Server Clock Deadline Expiry Auto-Submit (5s Test Clock)
    // -----------------------------------------------------------------------
    const shortExamRes = await fetch(`${baseUrl}/api/jamb/exam/start`, {
      method: "POST",
      headers: authHeader(learnerB.sessionToken),
      body: JSON.stringify({
        electives: ["economics", "commerce", "government"],
        durationSeconds: 5,
        customQuestionCounts: {
          use_of_english: 2,
          economics: 2,
          commerce: 2,
          government: 2
        }
      })
    });
    assert.strictEqual(shortExamRes.status, 201);
    const shortExamBody = (await shortExamRes.json()) as { examSession: any };
    const shortSessId = shortExamBody.examSession.sessionId;
    const firstShortQ = shortExamBody.examSession.questionsBySubject.use_of_english[0].questionId;

    await fetch(`${baseUrl}/api/jamb/exam/session/${encodeURIComponent(shortSessId)}/autosave`, {
      method: "PATCH",
      headers: authHeader(learnerB.sessionToken),
      body: JSON.stringify({ answers: { [firstShortQ]: "A" } })
    });

    // Wait past 5-second server deadline
    await new Promise((r) => setTimeout(r, 5200));

    const expiredPollRes = await fetch(
      `${baseUrl}/api/jamb/exam/session/${encodeURIComponent(shortSessId)}`,
      { headers: authHeader(learnerB.sessionToken) }
    );
    assert.strictEqual(expiredPollRes.status, 200);
    const expiredPollBody = (await expiredPollRes.json()) as {
      autoSubmitted: boolean;
      examSession: any;
      result: any;
      remainingMs: number;
    };
    assert.strictEqual(expiredPollBody.autoSubmitted, true, "Expired deadline must automatically submit session");
    assert.strictEqual(expiredPollBody.examSession.status, "expired_auto_submitted");
    assert.strictEqual(expiredPollBody.remainingMs, 0);
    assert.ok(expiredPollBody.result?.resultId, "Expired session must produce graded result");
    pass("Real server clock deadline expiry auto-submission verified.");

    // -----------------------------------------------------------------------
    // 7. Practice Completion & Learner Question Reporting / Resolution
    // -----------------------------------------------------------------------
    const pracCompRes = await fetch(`${baseUrl}/api/jamb/practice/complete`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        practiceSessionId: "jprac-suite-001",
        subject: "mathematics",
        topic: "Algebra, Quadratics & Sequences",
        questionIds: INITIAL_JAMB_BANK_BY_SUBJECT.mathematics.slice(0, 5).map((q) => q.questionId),
        answers: INITIAL_JAMB_BANK_BY_SUBJECT.mathematics.slice(0, 5).reduce(
          (acc, q) => ({ ...acc, [q.questionId]: q.correctAnswer }),
          {}
        ),
        responseTimesMs: {}
      })
    });
    assert.strictEqual(pracCompRes.status, 200);

    const reportRes = await fetch(`${baseUrl}/api/jamb/reports`, {
      method: "POST",
      headers: authHeader(learnerA.sessionToken),
      body: JSON.stringify({
        questionId: draftId,
        issueType: "typo",
        description: "Minor spacing typo in unit notation."
      })
    });
    assert.strictEqual(reportRes.status, 201);
    const reportBody = (await reportRes.json()) as { report: any };

    const teacherReportsRes = await fetch(`${baseUrl}/api/jamb/reports?status=open`, {
      headers: authHeader(teacher.sessionToken)
    });
    assert.strictEqual(teacherReportsRes.status, 200);
    const teacherReportsBody = (await teacherReportsRes.json()) as { reports: any[] };
    assert.ok(teacherReportsBody.reports.some((r) => r.reportId === reportBody.report.reportId));

    const resolveRes = await fetch(
      `${baseUrl}/api/jamb/reports/${encodeURIComponent(reportBody.report.reportId)}`,
      {
        method: "PATCH",
        headers: authHeader(teacher.sessionToken),
        body: JSON.stringify({ status: "resolved", resolutionNote: "Fixed unit spacing." })
      }
    );
    assert.strictEqual(resolveRes.status, 200);
    pass("Mode A practice completion tracking & learner-to-Teacher-Studio error report resolution verified.");

    // -----------------------------------------------------------------------
    // 8. Offline Subject Packs, IndexedDB Offline Mode B & Deduplicated Reconnect Sync
    // -----------------------------------------------------------------------
    const packsRes = await fetch(`${baseUrl}/api/jamb/packs`, {
      headers: authHeader(learnerA.sessionToken)
    });
    assert.strictEqual(packsRes.status, 200);
    const packsBody = (await packsRes.json()) as { packs: any[] };
    assert.strictEqual(packsBody.packs.length, 9, "All 9 UTME subjects must expose downloadable pack metadata");
    assert.ok(packsBody.packs.every((p) => p.sizeBytes > 0 && p.questionCount >= 40));

    // Fetch 4 packs and store into jambOfflineDb (simulating offline download)
    const offlineSubjects: JambSubjectId[] = ["use_of_english", "biology", "chemistry", "physics"];
    for (const s of offlineSubjects) {
      const bRes = await fetch(`${baseUrl}/api/jamb/packs/${s}`, {
        headers: authHeader(learnerA.sessionToken)
      });
      assert.strictEqual(bRes.status, 200);
      const bBody = (await bRes.json()) as { bundle: any };
      await jambOfflineDb.savePack(bBody.bundle);
    }

    // Configure client browser stubs pointing fetch + auth token at Learner A offline -> online
    const origFetch = globalThis.fetch;
    const origNavigator = (globalThis as any).navigator;

    (globalThis as any).fetch = (input: RequestInfo | URL, init?: RequestInit) => {
      const raw = typeof input === "string" ? input : input.toString();
      const target = raw.startsWith("/") ? `${baseUrl}${raw}` : raw;
      return origFetch(target, init);
    };
    const syncedGate = await emailAllowlistService.exchangeFirebaseIdToken(learnerA.idToken);
    assert.ok(syncedGate.isAllowed, "Client emailAllowlistService must hold Learner A verified session");

    let simulatedOnline = false;
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      get() {
        return { onLine: simulatedOnline };
      }
    });

    const offlineExamRes = await jambService.startExam(["biology", "chemistry", "physics"]);
    assert.ok(offlineExamRes.examSession, "Offline Mode B must start when all 4 subject packs are cached");
    assert.strictEqual(offlineExamRes.examSession.verificationMode, "offline_local");

    const snap: JambExamAutosaveSnapshot = {
      ...offlineExamRes.snapshot!,
      answers: {
        [offlineExamRes.examSession.questionsBySubject.use_of_english[0].questionId]: "A"
      }
    };
    const offlineResult = await jambService.submitExam(snap);
    assert.strictEqual(offlineResult.verificationStatus, "offline_pending_sync");
    assert.strictEqual(offlineResult.scoreLabel, "MOOS Simulated Score");
    assert.strictEqual(await jambService.getPendingSyncCount(), 1, "Offline submit must enqueue 1 sync item");

    // Reconnect and sync against real Express server
    simulatedOnline = true;

    try {
      const syncFirst = await jambService.syncPendingOfflineBatches();
      assert.strictEqual(syncFirst.synced, 1, "Reconnect sync must reconcile the 1 offline exam submission");
      assert.strictEqual(await jambService.getPendingSyncCount(), 0, "Pending sync queue must drain cleanly");

      const updatedResults = await jambOfflineDb.getExamResultsForAccount(learnerA.email);
      assert.ok(
        updatedResults.some((r) => r.sessionId === snap.sessionId && r.verificationStatus === "server_verified"),
        "Synced offline exam result must transition from offline_pending_sync to server_verified"
      );

      // Replay identical offline batch directly to prove server idempotent dedup
      const dupSyncRes = await origFetch(`${baseUrl}/api/jamb/sync/offline-batch`, {
        method: "POST",
        headers: authHeader(learnerA.sessionToken),
        body: JSON.stringify({
          offlineExamSubmissions: [
            {
              sessionId: snap.sessionId,
              submissionIdempotencyKey: `idem-${snap.sessionId}`,
              subjects: snap.subjects,
              answers: snap.answers,
              flaggedQuestionIds: [],
              questionIdsBySubject: {
                use_of_english: snap.questionsBySubject.use_of_english.map((q) => q.questionId),
                biology: snap.questionsBySubject.biology.map((q) => q.questionId),
                chemistry: snap.questionsBySubject.chemistry.map((q) => q.questionId),
                physics: snap.questionsBySubject.physics.map((q) => q.questionId)
              },
              startedAt: snap.startedAt,
              submittedAt: offlineResult.submittedAt,
              timeSpentSeconds: 60
            }
          ]
        })
      });
      assert.strictEqual(dupSyncRes.status, 200);
      const dupSyncBody = (await dupSyncRes.json()) as { syncedExamCount: number; skippedDuplicateCount: number };
      assert.strictEqual(dupSyncBody.syncedExamCount, 0);
      assert.strictEqual(dupSyncBody.skippedDuplicateCount, 1, "Duplicate sync replay must be cleanly ignored");

      const analyticsRes = await origFetch(`${baseUrl}/api/jamb/analytics`, {
        headers: authHeader(learnerA.sessionToken)
      });
      const analyticsBody = (await analyticsRes.json()) as { progress: any };
      assert.strictEqual(
        analyticsBody.progress.examHistory.length,
        2,
        "Learner A must have exactly 2 exams in history (1 online + 1 synced offline), zero duplicates"
      );
      pass("Offline study packs, offline Mode B exam (`offline_pending_sync`), and deduplicated reconnect sync verified.");
    } finally {
      globalThis.fetch = origFetch;
      if (origNavigator === undefined) {
        delete (globalThis as any).navigator;
      } else {
        Object.defineProperty(globalThis, "navigator", {
          configurable: true,
          value: origNavigator
        });
      }
    }

    console.log(`\n🎉 ALL ${checksPassed} JAMB UTME CBT ENGINE CHECKS PASSED.`);
    return { passed: true };
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

if (process.argv[1]?.includes("jambCbtEngine.test")) {
  runJambCbtEngineSuite()
    .then((r) => process.exit(r.passed ? 0 : 1))
    .catch((err) => {
      console.error("❌ JAMB CBT Engine Suite Failed:", err);
      process.exit(1);
    });
}
