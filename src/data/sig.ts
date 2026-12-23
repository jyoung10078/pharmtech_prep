import type { SigEntry } from './types';

export const sigEntries: SigEntry[] = [
  // ── Decode variants ──────────────────────────────────────────────────────────

  {
    id: 'sig-001',
    sig: '1 tab PO QID pc',
    plainEnglish: 'Take 1 tablet by mouth 4 times daily after meals.',
    abbreviations: [
      { abbr: 'tab', meaning: 'tablet' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'QID', meaning: 'four times daily (quater in die)' },
      { abbr: 'pc', meaning: 'after meals (post cibum)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-002',
    sig: 'ii caps PO BID ac',
    plainEnglish: 'Take 2 capsules by mouth twice daily before meals.',
    abbreviations: [
      { abbr: 'ii', meaning: '2 (Roman numeral)' },
      { abbr: 'caps', meaning: 'capsules' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'BID', meaning: 'twice daily (bis in die)' },
      { abbr: 'ac', meaning: 'before meals (ante cibum)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-003',
    sig: '1-2 tabs PO q4-6h PRN pain',
    plainEnglish: 'Take 1 to 2 tablets by mouth every 4 to 6 hours as needed for pain.',
    abbreviations: [
      { abbr: 'tabs', meaning: 'tablets' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'q4-6h', meaning: 'every 4 to 6 hours' },
      { abbr: 'PRN', meaning: 'as needed (pro re nata)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-004',
    sig: '5 mL PO TID × 10d',
    plainEnglish: 'Take 5 mL by mouth 3 times daily for 10 days.',
    abbreviations: [
      { abbr: 'mL', meaning: 'milliliter' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'TID', meaning: 'three times daily (ter in die)' },
      { abbr: '×', meaning: 'for (times/duration)' },
      { abbr: '10d', meaning: '10 days' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-005',
    sig: '1 tab SL PRN chest pain',
    plainEnglish: 'Place 1 tablet under the tongue as needed for chest pain.',
    abbreviations: [
      { abbr: 'tab', meaning: 'tablet' },
      { abbr: 'SL', meaning: 'sublingual (under the tongue)' },
      { abbr: 'PRN', meaning: 'as needed (pro re nata)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-006',
    sig: 'ii gtts OU BID',
    plainEnglish: 'Instill 2 drops in both eyes twice daily.',
    abbreviations: [
      { abbr: 'ii', meaning: '2 (Roman numeral)' },
      { abbr: 'gtts', meaning: 'drops (guttae)' },
      { abbr: 'OU', meaning: 'both eyes (oculus uterque)' },
      { abbr: 'BID', meaning: 'twice daily (bis in die)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-007',
    sig: '1 cap PO QHS',
    plainEnglish: 'Take 1 capsule by mouth every night at bedtime.',
    abbreviations: [
      { abbr: 'cap', meaning: 'capsule' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'QHS', meaning: 'every hour of sleep / every night at bedtime (quaque hora somni)' },
    ],
    variant: 'decode',
  },

  {
    id: 'sig-008',
    sig: '0.5 mL IM q week',
    plainEnglish: 'Inject 0.5 mL intramuscularly once a week.',
    abbreviations: [
      { abbr: 'mL', meaning: 'milliliter' },
      { abbr: 'IM', meaning: 'intramuscular injection' },
      { abbr: 'q week', meaning: 'once weekly (every week)' },
    ],
    variant: 'decode',
  },

  // ── Spot-error variants ───────────────────────────────────────────────────────

  {
    id: 'sig-009',
    sig: '1 tab PO QD',
    plainEnglish: 'Take 1 tablet by mouth once daily.',
    abbreviations: [
      { abbr: 'tab', meaning: 'tablet' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'QD', meaning: 'every day (quaque die) — DANGEROUS ABBREVIATION' },
    ],
    variant: 'spot-error',
    errorField: 'QD',
    errorExplanation:
      "QD (every day) is on the ISMP dangerous abbreviations list because it is easily misread as QID (four times daily). The safe alternative is to write 'daily' in full.",
  },

  {
    id: 'sig-010',
    sig: '1 tab PO q.d.',
    plainEnglish: 'Take 1 tablet by mouth once daily.',
    abbreviations: [
      { abbr: 'tab', meaning: 'tablet' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'q.d.', meaning: 'every day — DANGEROUS ABBREVIATION (trailing period)' },
    ],
    variant: 'spot-error',
    errorField: 'q.d.',
    errorExplanation:
      "q.d. with a trailing period can be misread as q.i.d. (four times daily). Write 'daily' in full per ISMP guidelines.",
  },

  {
    id: 'sig-011',
    sig: 'MS 1 tab PO PRN pain',
    plainEnglish: 'Take 1 tablet of morphine sulfate by mouth as needed for pain.',
    abbreviations: [
      { abbr: 'MS', meaning: 'morphine sulfate OR magnesium sulfate — DANGEROUS ABBREVIATION' },
      { abbr: 'tab', meaning: 'tablet' },
      { abbr: 'PO', meaning: 'by mouth (per os)' },
      { abbr: 'PRN', meaning: 'as needed (pro re nata)' },
    ],
    variant: 'spot-error',
    errorField: 'MS',
    errorExplanation:
      "'MS' is an ISMP dangerous abbreviation because it can mean either morphine sulfate or magnesium sulfate. The full drug name must always be written.",
  },

  {
    id: 'sig-012',
    sig: 'u 10 units insulin subcut AC',
    plainEnglish: 'Inject 10 units of insulin subcutaneously before meals.',
    abbreviations: [
      { abbr: 'u', meaning: 'units — DANGEROUS ABBREVIATION' },
      { abbr: 'subcut', meaning: 'subcutaneous injection' },
      { abbr: 'AC', meaning: 'before meals (ante cibum)' },
    ],
    variant: 'spot-error',
    errorField: 'u',
    errorExplanation:
      "The abbreviation 'u' for units is on the ISMP dangerous abbreviations list because it can be misread as a '0', leading to a 10-fold overdose. Write 'units' in full.",
  },
];
