import assert from "assert";
import type { VerifiedAuthSession } from "../types/emailAllowlist";
import { serverWaecEngine } from "../../server/waecEngine";

/**
 * Minimal pure-TypeScript OOXML (.docx) ZIP builder (STORE compression)
 * so tests exercise real `mammoth.extractRawText` + `mammoth.convertToHtml`
 * on genuine Word document binary buffers.
 */
function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createStoredZip(entries: Array<{ name: string; data: Buffer }>): Buffer {
  const localChunks: Buffer[] = [];
  const centralChunks: Buffer[] = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, "utf8");
    const crc = crc32(entry.data);
    const size = entry.data.length;

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0, 6);
    localHeader.writeUInt16LE(0, 8); // STORE
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(size, 18);
    localHeader.writeUInt32LE(size, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localChunks.push(localHeader, nameBuf, entry.data);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0, 8);
    centralHeader.writeUInt16LE(0, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(size, 20);
    centralHeader.writeUInt32LE(size, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralChunks.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + size;
  }

  const centralDir = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDir, eocd]);
}

function buildMinimalDocxBuffer(documentBodyXml: string): Buffer {
  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${documentBodyXml}</w:body>
</w:document>`;

  return createStoredZip([
    { name: "[Content_Types].xml", data: Buffer.from(contentTypes, "utf8") },
    { name: "_rels/.rels", data: Buffer.from(rels, "utf8") },
    { name: "word/document.xml", data: Buffer.from(documentXml, "utf8") }
  ]);
}

const staffSession: VerifiedAuthSession = {
  email: "mahruf@moos.academy",
  fullName: "Mahruf Damilare Oso",
  role: "owner",
  isOwner: true,
  isAdminOrOwner: true,
  authProvider: "password",
  issuedAt: Date.now(),
  expiresAt: Date.now() + 3600_000
};

const learnerSession: VerifiedAuthSession = {
  email: "student.jss1@moos.academy",
  fullName: "Adaeze Okafor",
  role: "learner",
  isOwner: false,
  isAdminOrOwner: false,
  authProvider: "password",
  issuedAt: Date.now(),
  expiresAt: Date.now() + 3600_000
};

function makeSubstantiveChapterPayload(chapterNumber: number, title: string) {
  return {
    chapterNumber,
    chapterTitle: title,
    introduction: `In Chapter ${chapterNumber} (${title}), learners build solid conceptual foundations directly aligned with the MOOS Academy curriculum sequence.`,
    learningObjectives: [
      `Define and apply the core rules of ${title}.`,
      `Solve structured exercises involving ${title} with step-by-step accuracy.`
    ],
    definitions: [
      {
        term: `${title} Principle`,
        definition: `Fundamental rule governing operations in Chapter ${chapterNumber}.`
      }
    ],
    lessonSections: [
      {
        heading: `${title} Core Explanations`,
        keyRule: `Always verify place value, signs, and operation order when working through ${title}.`,
        explanation: `This unit presents the complete instructional explanation for Chapter ${chapterNumber} (${title}), guiding learners from concrete definitions through symbolic representation and worked applications.`,
        commonTrap: "Skipping intermediate steps before verifying units or signs."
      }
    ],
    workedExamples: [
      {
        id: `ex-${chapterNumber}-1`,
        title: `Worked Example ${chapterNumber}.1`,
        problemStatement: `Evaluate the primary Chapter ${chapterNumber} expression for 12 + 8.`,
        steps: ["Identify the two terms: 12 and 8.", "Combine carefully to verify 20."],
        finalAnswer: "20",
        examinerTip: "Show every step clearly."
      }
    ],
    guidedActivities: [`Classwork Activity ${chapterNumber}: Solve 3 partner problems on ${title}.`],
    independentPractice: [`Independent Drill ${chapterNumber}: Complete problems 1 to 5 independently.`],
    revisionNotes: [`Revision Note: Review the definition and worked example for ${title}.`],
    assessmentSeeds: [
      {
        questionFormat: "objective_mcq" as const,
        classification: "textbook_exercise" as const,
        stem: `[Ch. ${chapterNumber}] What is the sum when 12 is added to 8 in the ${title} starter check?`,
        options: { A: "18", B: "20", C: "22", D: "24" },
        correctOption: "B" as const,
        workedSolution: ["12 + 8 = 20."],
        underlyingConcept: title,
        difficulty: "foundational" as const
      }
    ]
  };
}

async function runTests() {
  console.log("🚀 Running MOOS Academy Textbook-to-Mastery-Unit Migration Pipeline Verification...\n");
  serverWaecEngine.resetStateForTesting();

  // 1. Register Baseline Integrity & Wave 3 Exclusion
  {
    const ov = serverWaecEngine.getMigrationOverview(staffSession);
    assert.strictEqual(ov.statusCode, 200);
    const register = ov.register!;
    assert.strictEqual(register.length, 11, "Register must contain Wave 1 + Wave 2 + 9 Wave 3 titles");

    const w1 = register.find((r) => r.migrationId === "mig-jss1-math-v3")!;
    assert.strictEqual(w1.wave, 1);
    assert.strictEqual(w1.authorByline, "MAHRUF DAMILARE OSO");
    assert.strictEqual(w1.imprint, "MOOS Academy");
    assert.strictEqual(w1.totalAuthorisedChapters, 20);
    assert.strictEqual(w1.overallStatus, "NOT STARTED");
    assert.strictEqual(w1.chaptersIngested, 0);

    const w2 = register.find((r) => r.migrationId === "mig-ceem-english-ch1-26")!;
    assert.strictEqual(w2.wave, 2);
    assert.strictEqual(w2.maxAuthorisedChapter, 26);
    assert.strictEqual(w2.totalAuthorisedChapters, 26);
    assert.strictEqual(w2.overallStatus, "NOT STARTED");

    const w3Titles = register.filter((r) => r.wave === 3);
    assert.strictEqual(w3Titles.length, 9);
    for (const w3 of w3Titles) {
      assert.strictEqual(w3.readinessEligible, false);
      assert.strictEqual(w3.overallStatus, "BLOCKED");
      assert.strictEqual(w3.chaptersIngested, 0);
    }
    console.log("  ✅ Register Baseline Integrity (Wave 1, Wave 2 Ch 1–26, 9 Wave 3 excluded) verified.");
  }

  // 2. RBAC & Sequencing Guards
  {
    const learnerOv = serverWaecEngine.getMigrationOverview(learnerSession);
    assert.strictEqual(learnerOv.statusCode, 403, "Learners must not access staff migration controls");

    const w2Early = serverWaecEngine.ingestMigrationChapter(
      staffSession,
      "mig-ceem-english-ch1-26",
      makeSubstantiveChapterPayload(1, "Nouns")
    );
    assert.strictEqual(w2Early.statusCode, 409, "Wave 2 must be blocked until Wave 1 is validated");

    const w3Attempt = serverWaecEngine.ingestMigrationChapter(
      staffSession,
      "mig-wave3-primary-math",
      makeSubstantiveChapterPayload(1, "Counting")
    );
    assert.strictEqual(w3Attempt.statusCode, 403, "Wave 3 titles must reject ingestion");
    console.log("  ✅ RBAC, Wave 1->2 sequence guardrail, and Wave 3 block verified.");
  }

  // 3. Real .docx binary ingestion via mammoth (with table + MCQ) & Learner Isolation before Publish
  {
    const docxXml = `
      <w:p><w:r><w:t>Chapter 1: Whole Numbers and Place Value</w:t></w:r></w:p>
      <w:p><w:r><w:t>Introduction</w:t></w:r></w:p>
      <w:p><w:r><w:t>Whole numbers allow us to count, compare, and represent quantities accurately across daily life and mathematics.</w:t></w:r></w:p>
      <w:p><w:r><w:t>Learning Objectives</w:t></w:r></w:p>
      <w:p><w:r><w:t>Identify place values from units to millions in whole numbers.</w:t></w:r></w:p>
      <w:p><w:r><w:t>Definitions</w:t></w:r></w:p>
      <w:p><w:r><w:t>Place Value: The value represented by a digit based on its position in a number.</w:t></w:r></w:p>
      <w:p><w:r><w:t>Explanation</w:t></w:r></w:p>
      <w:p><w:r><w:t>In base ten notation, each digit position increases by a factor of ten as you move one place to the left.</w:t></w:r></w:p>
      <w:tbl>
        <w:tr><w:tc><w:p><w:r><w:t>Digit</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Place</w:t></w:r></w:p></w:tc></w:tr>
        <w:tr><w:tc><w:p><w:r><w:t>4</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Hundreds</w:t></w:r></w:p></w:tc></w:tr>
      </w:tbl>
      <w:p><w:r><w:t>Worked Example 1</w:t></w:r></w:p>
      <w:p><w:r><w:t>Find the place value of 7 in 472.</w:t></w:r></w:p>
      <w:p><w:r><w:t>Answer: 70</w:t></w:r></w:p>
      <w:p><w:r><w:t>Assessment</w:t></w:r></w:p>
      <w:p><w:r><w:t>1. What is the place value of 5 in 3,520?</w:t></w:r></w:p>
      <w:p><w:r><w:t>A. 5</w:t></w:r></w:p>
      <w:p><w:r><w:t>B. 50</w:t></w:r></w:p>
      <w:p><w:r><w:t>C. 500</w:t></w:r></w:p>
      <w:p><w:r><w:t>D. 5000</w:t></w:r></w:p>
      <w:p><w:r><w:t>Answer: C</w:t></w:r></w:p>
    `;
    const docxBuffer = buildMinimalDocxBuffer(docxXml);
    const ingestRes = await serverWaecEngine.ingestMigrationDocx(staffSession, "mig-jss1-math-v3", {
      fileName: "JSS1_Mathematics_Premium_v3.docx",
      docxBase64: docxBuffer.toString("base64")
    });

    assert.strictEqual(ingestRes.statusCode, 200);
    assert.strictEqual(ingestRes.ingestedChapters!.length, 1);
    const ch1 = ingestRes.ingestedChapters![0];
    assert.strictEqual(ch1.chapterNumber, 1);
    assert.strictEqual(ch1.chapterStatus, "INGESTED");
    assert.strictEqual(ch1.publishedToLearner, false);
    assert.strictEqual(ch1.tablesHtml.length, 1, "Table from .docx must be preserved");
    assert.strictEqual(ch1.assessmentSeeds.length, 1);
    assert.strictEqual(ch1.assessmentSeeds[0].correctOption, "C");

    // Learner isolation check: unpublished chapter MUST NOT appear in learner syllabus or practice questions
    const sylBefore = serverWaecEngine.getSyllabusOverview();
    assert.ok(!sylBefore.subjects.some((s) => s.id === "jss1_mathematics"));
    const pqBefore = serverWaecEngine.getPracticeQuestions(learnerSession, {
      subject: "jss1_mathematics"
    });
    assert.strictEqual(pqBefore.questions.length, 0);

    // Publication blocked before validation
    const earlyPub = serverWaecEngine.publishMigrationChapter(staffSession, "mig-jss1-math-v3", 1);
    assert.strictEqual(earlyPub.statusCode, 400);

    // Idempotent re-ingestion check (no duplicates)
    const reIngest = await serverWaecEngine.ingestMigrationDocx(staffSession, "mig-jss1-math-v3", {
      fileName: "JSS1_Mathematics_Premium_v3.docx",
      docxBase64: docxBuffer.toString("base64")
    });
    assert.strictEqual(reIngest.entry!.chaptersIngested, 1);
    assert.strictEqual(reIngest.ingestedChapters![0].checkpointVersion, 2);

    // Stub rejection check
    const stubRes = serverWaecEngine.ingestMigrationChapter(staffSession, "mig-jss1-math-v3", {
      chapterNumber: 3,
      chapterTitle: "Factors"
    });
    assert.strictEqual(stubRes.statusCode, 200);
    const stubVal = serverWaecEngine.validateMigrationChapter(staffSession, "mig-jss1-math-v3", 3);
    assert.strictEqual(stubVal.statusCode, 400, "Title-only stub must fail validation");

    console.log("  ✅ Real mammoth .docx ingestion, table preservation, learner isolation, stub rejection & idempotency verified.");
  }

  // 4. Complete Wave 1 (20 chapters) -> Validate -> Publish -> Unlock Wave 2 -> Enforce Ch. 27 Boundary
  {
    for (let ch = 1; ch <= 20; ch++) {
      const payload = makeSubstantiveChapterPayload(ch, `JSS1 Topic ${ch}`);
      const ing = serverWaecEngine.ingestMigrationChapter(staffSession, "mig-jss1-math-v3", payload);
      assert.strictEqual(ing.statusCode, 200);
      const val = serverWaecEngine.validateMigrationChapter(staffSession, "mig-jss1-math-v3", ch);
      assert.strictEqual(val.statusCode, 200);
    }

    const pubAll = serverWaecEngine.publishAllValidatedMigrationChapters(
      staffSession,
      "mig-jss1-math-v3"
    );
    assert.strictEqual(pubAll.statusCode, 200);
    assert.strictEqual(pubAll.entry!.overallStatus, "PUBLISHED");
    assert.strictEqual(pubAll.entry!.chaptersPublished, 20);

    // Published textbook now appears in mastery syllabus with MAHRUF DAMILARE OSO + MOOS Academy
    const sylAfter = serverWaecEngine.getSyllabusOverview();
    const jss1Subj = sylAfter.subjects.find((s) => s.id === "jss1_mathematics");
    assert.ok(jss1Subj, "Published Wave 1 textbook must appear in mastery hub");
    assert.strictEqual(jss1Subj!.trackType, "textbook_mastery");
    assert.strictEqual(jss1Subj!.authorByline, "MAHRUF DAMILARE OSO");
    assert.strictEqual(jss1Subj!.imprint, "MOOS Academy");
    assert.strictEqual(jss1Subj!.topics.length, 20);

    // Questions carry classification textbook_exercise and examYear = null
    const pqAfter = serverWaecEngine.getPracticeQuestions(learnerSession, {
      subject: "jss1_mathematics"
    });
    assert.strictEqual(pqAfter.questions.length, 20);
    assert.ok(
      pqAfter.questions.every(
        (q) => q.classification === "textbook_exercise" && q.examYear === null
      )
    );

    // Now Wave 2 is unlocked, AND Chapter 27 boundary MUST be enforced
    const w2Ch1 = serverWaecEngine.ingestMigrationChapter(
      staffSession,
      "mig-ceem-english-ch1-26",
      makeSubstantiveChapterPayload(1, "Parts of Speech")
    );
    assert.strictEqual(w2Ch1.statusCode, 200);

    const w2Ch26 = serverWaecEngine.ingestMigrationChapter(
      staffSession,
      "mig-ceem-english-ch1-26",
      makeSubstantiveChapterPayload(26, "Comprehension Mastery")
    );
    assert.strictEqual(w2Ch26.statusCode, 200);

    const w2Ch27 = serverWaecEngine.ingestMigrationChapter(
      staffSession,
      "mig-ceem-english-ch1-26",
      makeSubstantiveChapterPayload(27, "Unauthorized Future Chapter")
    );
    assert.strictEqual(w2Ch27.statusCode, 400, "Chapter 27 must strictly be rejected");
    assert.ok(w2Ch27.error!.includes("Chapter 27"));

    console.log("  ✅ Wave 1 publication, Wave 2 unlock, and Chapter 27 boundary enforcement verified.");
  }

  // 5. Mastery Loop & Textbook-Grounded Remediation Verification
  {
    const topicId = "mig-jss1-math-ch-1";
    const lessonRes = serverWaecEngine.recordLessonProgress(learnerSession, {
      subject: "jss1_mathematics",
      topicId,
      learningTimeSeconds: 90,
      completed: true
    });
    assert.strictEqual(lessonRes.statusCode, 200);
    assert.strictEqual(
      lessonRes.topicMastery!.masteryStatus,
      "learning",
      "Lesson completion must never award mastery"
    );

    const qList = serverWaecEngine.getPracticeQuestions(learnerSession, {
      subject: "jss1_mathematics",
      topicId
    });
    const q = qList.questions[0];

    const failAttempt = serverWaecEngine.completePractice(learnerSession, {
      subject: "jss1_mathematics",
      topicId,
      feedbackMode: "end_of_test",
      timeSpentSeconds: 30,
      responses: [{ questionId: q.questionId, answer: "A" }]
    });
    assert.strictEqual(failAttempt.statusCode, 200);
    assert.strictEqual(failAttempt.result!.passedThreshold, false);
    assert.strictEqual(
      failAttempt.result!.updatedProgress.topicMastery[topicId].masteryStatus,
      "needs_remediation"
    );

    const rem = serverWaecEngine.buildRemediationBlueprint(learnerSession, {
      subject: "jss1_mathematics",
      topicId,
      missedQuestions: [{ questionId: q.questionId, chosenAnswer: "A" }]
    });
    assert.strictEqual(rem.statusCode, 200);
    assert.ok(rem.textbookReferenceContext, "Remediation blueprint must include original textbook context");
    assert.ok(
      rem.fallbackPackage!.items[0].simplerExplanatoryLesson.includes("JSS1 Mathematics Premium Textbook"),
      "Remediation lesson must cite original textbook reference"
    );
    assert.ok(
      rem.fallbackPackage!.remediationExercises.every(
        (ex) =>
          ex.isAiGenerated === true &&
          ex.provenanceLabel === "AI-Generated Remediation Practice (Unverified Simulation)" &&
          ex.examYear === null
      )
    );

    const remDone = serverWaecEngine.completeRemediation(learnerSession, {
      subject: "jss1_mathematics",
      topicIds: [topicId],
      learningTimeSeconds: 60
    });
    assert.strictEqual(remDone.statusCode, 200);
    assert.strictEqual(
      remDone.progress!.topicMastery[topicId].masteryStatus,
      "reassessment_pending"
    );

    const passReassess = serverWaecEngine.completePractice(learnerSession, {
      subject: "jss1_mathematics",
      topicId,
      feedbackMode: "end_of_test",
      timeSpentSeconds: 25,
      isReassessment: true,
      responses: [{ questionId: q.questionId, answer: "B" }]
    });
    assert.strictEqual(passReassess.statusCode, 200);
    assert.strictEqual(
      passReassess.result!.updatedProgress.topicMastery[topicId].masteryStatus,
      "mastered"
    );

    console.log("  ✅ Mastery gating, textbook-grounded remediation, and reassessment loop verified.");
  }

  console.log("\n🎉 ALL TEXTBOOK MIGRATION PIPELINE VERIFICATION TESTS PASSED!");
}

runTests().catch((err) => {
  console.error("❌ Textbook migration test failed:", err);
  process.exit(1);
});
