import {
  JambDifficulty,
  JambOptionKey,
  JambQuestionRecord,
  JambSubjectId
} from "../../types/jambCbt";

export interface RawJambSeedItem {
  id: string;
  topic: string;
  subtopic: string;
  learningObjective: string;
  question: string;
  mathExpression?: string;
  options: [string, string, string, string];
  correctAnswer: JambOptionKey;
  explanation: string;
  underlyingConcept: string;
  distractorNotes: [string, string, string, string];
  furtherPracticeTip: string;
  difficulty: JambDifficulty;
  syllabusReference: string;
}

export function buildJambSubjectBank(
  subject: JambSubjectId,
  items: RawJambSeedItem[]
): JambQuestionRecord[] {
  const baselineTimestamp = "2026-11-30T08:00:00.000Z";
  return items.map((item) => ({
    questionId: item.id,
    subject,
    topic: item.topic,
    subtopic: item.subtopic,
    learningObjective: item.learningObjective,
    question: item.question,
    mathExpression: item.mathExpression,
    options: {
      A: item.options[0],
      B: item.options[1],
      C: item.options[2],
      D: item.options[3]
    },
    correctAnswer: item.correctAnswer,
    explanation: item.explanation,
    underlyingConcept: item.underlyingConcept,
    distractorReasons: {
      A: item.distractorNotes[0],
      B: item.distractorNotes[1],
      C: item.distractorNotes[2],
      D: item.distractorNotes[3]
    },
    furtherPracticeTip: item.furtherPracticeTip,
    difficulty: item.difficulty,
    syllabusReference: item.syllabusReference,
    questionType: "original",
    sourceReference: "MOOS Original UTME Curriculum Bank (2026)",
    reviewStatus: "approved",
    active: true,
    version: 1,
    versionHistory: [],
    createdBy: "moos_editorial_board",
    createdAt: baselineTimestamp,
    updatedAt: baselineTimestamp
  }));
}
