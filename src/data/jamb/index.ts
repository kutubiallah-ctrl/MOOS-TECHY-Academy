import { JambQuestionRecord, JambSubjectId } from "../../types/jambCbt";
import { JAMB_SUBJECT_MAP, JAMB_SUBJECTS, JAMB_SYLLABUS_MAP } from "./syllabusMap";
import { JAMB_ENGLISH_BANK } from "./englishBank";
import { JAMB_MATHEMATICS_BANK } from "./mathematicsBank";
import { JAMB_PHYSICS_BANK } from "./physicsBank";
import { JAMB_CHEMISTRY_BANK } from "./chemistryBank";
import { BIOLOGY_JAMB_BANK } from "./biologyBank";
import { ECONOMICS_JAMB_BANK } from "./economicsBank";
import { COMMERCE_JAMB_BANK } from "./commerceBank";
import { ACCOUNTING_JAMB_BANK } from "./accountingBank";
import { GOVERNMENT_JAMB_BANK } from "./governmentBank";

export const ALL_INITIAL_JAMB_QUESTIONS: JambQuestionRecord[] = [
  ...JAMB_ENGLISH_BANK,
  ...JAMB_MATHEMATICS_BANK,
  ...JAMB_PHYSICS_BANK,
  ...JAMB_CHEMISTRY_BANK,
  ...BIOLOGY_JAMB_BANK,
  ...ECONOMICS_JAMB_BANK,
  ...COMMERCE_JAMB_BANK,
  ...ACCOUNTING_JAMB_BANK,
  ...GOVERNMENT_JAMB_BANK
];

export const INITIAL_JAMB_BANK_BY_SUBJECT: Record<JambSubjectId, JambQuestionRecord[]> = {
  use_of_english: JAMB_ENGLISH_BANK,
  mathematics: JAMB_MATHEMATICS_BANK,
  physics: JAMB_PHYSICS_BANK,
  chemistry: JAMB_CHEMISTRY_BANK,
  biology: BIOLOGY_JAMB_BANK,
  economics: ECONOMICS_JAMB_BANK,
  commerce: COMMERCE_JAMB_BANK,
  financial_accounting: ACCOUNTING_JAMB_BANK,
  government: GOVERNMENT_JAMB_BANK
};

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function getJambSubjectSyllabusNodes(subject: JambSubjectId) {
  return JAMB_SYLLABUS_MAP.filter((node) => node.subject === subject);
}

export { JAMB_SUBJECTS, JAMB_SUBJECT_MAP, JAMB_SYLLABUS_MAP };
