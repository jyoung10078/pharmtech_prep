import type { CaseVignette } from './types';

export const caseVignettes: CaseVignette[] = [
  {
    id: 'cv-001',
    scenario:
      'A patient brings in a prescription for Vicodin (hydrocodone/APAP). The prescriber\'s DEA number on the Rx is "AB1234567". What should the technician do?',
    choices: [
      {
        id: 'cv-001-a',
        text: 'Verify the DEA number using the DEA validation formula before processing the prescription.',
        isCorrect: true,
        explanation:
          'The DEA validation formula (sum of digits 1, 3, 5 added to twice the sum of digits 2, 4, 6; last digit of total must match the 7th digit) must be checked for all Schedule II–V controlled substances. Verifying the DEA number is a required step to detect fraudulent prescriptions before dispensing.',
      },
      {
        id: 'cv-001-b',
        text: 'Fill it immediately — the DEA number looks fine at a glance.',
        isCorrect: false,
        explanation:
          'Visual inspection alone is insufficient. The DEA number must be mathematically validated using the checksum formula. Skipping this step allows fraudulent prescriptions to pass undetected and violates controlled-substance dispensing requirements.',
      },
      {
        id: 'cv-001-c',
        text: 'Call the patient\'s insurance first to confirm coverage before checking the DEA number.',
        isCorrect: false,
        explanation:
          'Insurance verification is a separate workflow step and does not substitute for DEA number validation. Processing a potentially fraudulent controlled-substance prescription before confirming DEA validity creates regulatory and patient-safety risk.',
      },
      {
        id: 'cv-001-d',
        text: 'Refuse to fill the prescription without calling the prescriber, regardless of whether the DEA number validates.',
        isCorrect: false,
        explanation:
          'Refusing to fill a prescription simply because it contains a controlled substance is not appropriate. The technician\'s responsibility is to validate the DEA number using the checksum formula; if it passes, the prescription can be processed normally.',
      },
    ],
  },
  {
    id: 'cv-002',
    scenario:
      'A customer asks the technician which OTC cold medicine is best for someone with high blood pressure.',
    choices: [
      {
        id: 'cv-002-a',
        text: 'Refer the question to the pharmacist, because product selection for a patient with a specific medical condition is clinical counseling beyond the technician\'s scope of practice.',
        isCorrect: true,
        explanation:
          'Recommending a drug product based on a patient\'s medical condition constitutes clinical counseling, which is exclusively within the pharmacist\'s scope of practice. The technician must refer such questions to the pharmacist to protect the patient and comply with state pharmacy practice acts.',
      },
      {
        id: 'cv-002-b',
        text: 'Recommend a decongestant-free product, since those are generally considered safer for hypertensive patients.',
        isCorrect: false,
        explanation:
          'Even if the guidance is directionally accurate, making a specific product recommendation for a patient with a medical condition is clinical counseling that exceeds the technician\'s legal scope. This must be handled by the pharmacist, who can also assess the patient\'s full medication profile.',
      },
      {
        id: 'cv-002-c',
        text: 'Tell the customer all OTC cold products are safe and they can choose whichever they prefer.',
        isCorrect: false,
        explanation:
          'This statement is factually incorrect and potentially harmful. Many OTC decongestants (e.g., pseudoephedrine, phenylephrine) can elevate blood pressure and are contraindicated or require caution in hypertensive patients. Giving inaccurate safety reassurances puts the patient at risk.',
      },
      {
        id: 'cv-002-d',
        text: 'Decline to help at all and direct the customer to their doctor.',
        isCorrect: false,
        explanation:
          'Declining to help entirely is poor customer service and unnecessary. The correct action is to refer the customer to the on-duty pharmacist, who is immediately available and qualified to provide the clinical guidance the customer needs.',
      },
    ],
  },
  {
    id: 'cv-003',
    scenario:
      'The pharmacy receives a phone call from someone claiming to be a nurse requesting a verbal order for a Schedule II controlled substance.',
    choices: [
      {
        id: 'cv-003-a',
        text: 'Inform the caller that C-II prescriptions cannot be received verbally except in a bona fide emergency, and that a written prescription must follow within 7 days.',
        isCorrect: true,
        explanation:
          'Under 21 CFR 1306.11, Schedule II controlled substances may only be dispensed on a written prescription. Emergency verbal orders are permitted solely when the prescribing practitioner (not office staff) determines an immediate need exists and personally calls the pharmacy. Even then, a written Rx must follow within 7 days. A nurse calling in a routine verbal C-II order does not meet these criteria.',
      },
      {
        id: 'cv-003-b',
        text: 'Accept the verbal order and document it in the system.',
        isCorrect: false,
        explanation:
          'Accepting a routine verbal order for a Schedule II substance violates federal DEA regulations (21 CFR 1306.11). This would expose the pharmacy to serious regulatory and legal liability regardless of who accepts the call.',
      },
      {
        id: 'cv-003-c',
        text: 'Transfer the call to the pharmacist and let them accept the verbal C-II order.',
        isCorrect: false,
        explanation:
          'Even the pharmacist cannot accept a routine verbal C-II order from a nurse. The restriction is statutory, not role-based. Transferring the call does not resolve the fundamental legal prohibition against verbal Schedule II prescriptions outside of a bona fide emergency called in by the prescriber directly.',
      },
      {
        id: 'cv-003-d',
        text: 'Refuse to take any message and hang up.',
        isCorrect: false,
        explanation:
          'Hanging up without explanation is unprofessional and unhelpful. The correct approach is to courteously explain the federal legal requirement and advise the caller that the prescriber must submit a written prescription (or call in a qualifying emergency order directly).',
      },
    ],
  },
  {
    id: 'cv-004',
    scenario:
      'While filling a prescription, the technician notices the patient has a documented penicillin allergy and the prescription is for amoxicillin.',
    choices: [
      {
        id: 'cv-004-a',
        text: 'Stop and alert the pharmacist immediately before dispensing the medication.',
        isCorrect: true,
        explanation:
          'Amoxicillin is a penicillin-class antibiotic. A documented penicillin allergy is a critical drug-allergy interaction that the pharmacist must clinically evaluate before the prescription is dispensed. The technician\'s role is to flag the concern and defer the clinical decision to the pharmacist.',
      },
      {
        id: 'cv-004-b',
        text: 'Fill the prescription since the pharmacist will perform a final check anyway.',
        isCorrect: false,
        explanation:
          'Assuming the pharmacist\'s final verification will catch the error does not eliminate the technician\'s responsibility to flag a known safety concern. If the pharmacist misses the alert at verification, a potentially life-threatening allergy reaction could occur. Technicians are expected to act on safety concerns proactively.',
      },
      {
        id: 'cv-004-c',
        text: 'Call the patient to ask about the severity of the allergy before proceeding.',
        isCorrect: false,
        explanation:
          'Calling the patient to triage an allergy is a clinical assessment that falls within the pharmacist\'s scope, not the technician\'s. Additionally, contacting the patient before the pharmacist has evaluated the situation bypasses the proper safety workflow.',
      },
      {
        id: 'cv-004-d',
        text: 'Substitute a different antibiotic that is not in the penicillin class.',
        isCorrect: false,
        explanation:
          'Technicians are not authorized to substitute medications or alter a prescription\'s drug without a pharmacist\'s direction and, typically, prescriber authorization. Unauthorized substitution constitutes practicing pharmacy without a license.',
      },
    ],
  },
  {
    id: 'cv-005',
    scenario:
      'A patient asks to pick up a controlled substance prescription for their spouse, stating the spouse is unable to come in.',
    choices: [
      {
        id: 'cv-005-a',
        text: 'Release the prescription to the authorized representative after verifying their ID and documenting the pickup per applicable state law.',
        isCorrect: true,
        explanation:
          'Most states and DEA regulations permit an authorized designee to pick up a controlled substance prescription on behalf of the patient, provided the pharmacy verifies the representative\'s identity and completes any required documentation (e.g., noting the representative\'s name and relationship in the dispensing record).',
      },
      {
        id: 'cv-005-b',
        text: 'Refuse — controlled substances can only be released directly to the patient.',
        isCorrect: false,
        explanation:
          'This is incorrect. While pharmacies may implement policies requiring patient pickup for certain controlled substances, federal law generally permits release to an authorized representative. Refusing outright without policy or state-law basis is unnecessarily restrictive and could harm patient care.',
      },
      {
        id: 'cv-005-c',
        text: 'Release the prescription without asking for identification.',
        isCorrect: false,
        explanation:
          'Identity verification is a required step when releasing controlled substances to a representative. Skipping ID verification violates pharmacy policy, state law in most jurisdictions, and responsible dispensing standards, and increases diversion risk.',
      },
      {
        id: 'cv-005-d',
        text: 'Contact law enforcement before releasing the prescription to verify the representative\'s identity.',
        isCorrect: false,
        explanation:
          'Contacting law enforcement is not a standard or appropriate step for a routine authorized-representative pickup. The pharmacy\'s own ID verification and documentation process is the correct mechanism for ensuring accountability.',
      },
    ],
  },
  {
    id: 'cv-006',
    scenario:
      'The technician is counting tablets and notices the pills look slightly different from the manufacturer image shown in the dispensing system. What should they do?',
    choices: [
      {
        id: 'cv-006-a',
        text: 'Set the medication aside and immediately notify the pharmacist before continuing the fill.',
        isCorrect: true,
        explanation:
          'An unexpected change in a tablet\'s physical appearance — color, shape, size, or imprint — can indicate a counterfeit product, a dispensing error, or a product quality issue. This is a patient safety concern that requires pharmacist evaluation before the medication is dispensed.',
      },
      {
        id: 'cv-006-b',
        text: 'Continue filling — tablet appearance varies between manufacturer lots.',
        isCorrect: false,
        explanation:
          'While minor lot-to-lot variation exists, the technician cannot independently determine whether a discrepancy is cosmetic or indicative of a serious issue (wrong drug, counterfeit, mislabeled stock). Continuing without notifying the pharmacist bypasses a critical safety checkpoint.',
      },
      {
        id: 'cv-006-c',
        text: 'Look up a different NDC in the system that matches the tablet\'s appearance and use that for billing.',
        isCorrect: false,
        explanation:
          'Selecting a different NDC to match an unverified tablet\'s appearance without pharmacist oversight could mask a dispensing error or product quality issue, and constitutes billing fraud if the NDC does not reflect the actual product dispensed.',
      },
      {
        id: 'cv-006-d',
        text: 'Return the stock to the shelf and open a new bottle, then continue filling.',
        isCorrect: false,
        explanation:
          'Returning potentially suspect stock to the shelf without reporting it allows the same product to be used in future fills, spreading the risk to other patients. The pharmacist must evaluate the product before it is returned to inventory or discarded.',
      },
    ],
  },
  {
    id: 'cv-007',
    scenario:
      'A customer wants to purchase a pseudoephedrine (PSE) product. Under the Combat Methamphetamine Epidemic Act (CMEA), what is the federal daily purchase limit for PSE?',
    choices: [
      {
        id: 'cv-007-a',
        text: '3.6 grams per day.',
        isCorrect: true,
        explanation:
          'The CMEA (21 U.S.C. § 830) sets a federal daily sales limit of 3.6 g of pseudoephedrine base per purchaser, with a 30-day limit of 9 g. Sales must be recorded in a logbook or electronic tracking system, and purchasers must present valid ID.',
      },
      {
        id: 'cv-007-b',
        text: '9 grams per day.',
        isCorrect: false,
        explanation:
          '9 grams is the federal 30-day limit, not the daily limit. Confusing these two thresholds could allow a customer to purchase well above the daily maximum. The daily limit is 3.6 g.',
      },
      {
        id: 'cv-007-c',
        text: '1.8 grams per day.',
        isCorrect: false,
        explanation:
          '1.8 g is not a threshold defined by the CMEA. The correct federal daily limit is 3.6 g. Some states impose stricter limits, but the baseline federal daily maximum is 3.6 g.',
      },
      {
        id: 'cv-007-d',
        text: 'There is no federal daily purchase limit for pseudoephedrine.',
        isCorrect: false,
        explanation:
          'The CMEA establishes clear federal daily (3.6 g) and 30-day (9 g) purchase limits for PSE. These limits are enforced at point of sale and require ID verification and logbook documentation. No federal limit is a dangerously incorrect answer.',
      },
    ],
  },
  {
    id: 'cv-008',
    scenario:
      'A technician receives a prescription with the sig written as "1 tab QD." What is the concern with this abbreviation?',
    choices: [
      {
        id: 'cv-008-a',
        text: '"QD" is on the ISMP\'s list of dangerous abbreviations because it can be misread as "QID" (four times daily), and the prescriber should be contacted to rewrite it as "once daily."',
        isCorrect: true,
        explanation:
          'The Institute for Safe Medication Practices (ISMP) lists "QD" as a dangerous abbreviation because handwritten "Q D" is frequently mistaken for "QID" (four times daily), which can quadruple the intended dose. The correct practice is to contact the prescriber for clarification and document the corrected sig using plain language.',
      },
      {
        id: 'cv-008-b',
        text: '"QD" is an acceptable and widely understood abbreviation meaning once daily; no clarification is needed.',
        isCorrect: false,
        explanation:
          '"QD" is explicitly listed on the ISMP\'s Do-Not-Use abbreviations list precisely because its widespread historical use led to medication errors. Acceptability in common parlance does not override patient safety standards endorsed by The Joint Commission and ISMP.',
      },
      {
        id: 'cv-008-c',
        text: 'The technician should interpret "QD" as twice daily and fill accordingly.',
        isCorrect: false,
        explanation:
          '"QD" does not mean twice daily (the abbreviation for twice daily is "BID"). Interpreting an ambiguous abbreviation unilaterally, without clarification from the prescriber, is a medication error. The technician must escalate ambiguous sigs to the pharmacist.',
      },
      {
        id: 'cv-008-d',
        text: '"QD" only appears on veterinary prescriptions and is not relevant to human pharmacy.',
        isCorrect: false,
        explanation:
          '"QD" has historically appeared on both human and veterinary prescriptions. Its prohibition on the ISMP dangerous abbreviations list applies specifically to human medication orders. This answer is factually incorrect.',
      },
    ],
  },
  {
    id: 'cv-009',
    scenario:
      'During a final narcotic count, the technician discovers the physical count for oxycodone 10 mg is off by 2 tablets from the recorded balance. What is the correct action?',
    choices: [
      {
        id: 'cv-009-a',
        text: 'Notify the pharmacist immediately and do not attempt to reconcile or adjust the count independently.',
        isCorrect: true,
        explanation:
          'Any discrepancy in a controlled substance count must be reported to the pharmacist at once. Controlled substance discrepancies may indicate diversion, theft, or a counting error requiring a formal investigation. The technician does not have the authority to independently resolve or document a resolution to a narcotic count discrepancy.',
      },
      {
        id: 'cv-009-b',
        text: 'Recount the tablets and adjust the log to match the physical count.',
        isCorrect: false,
        explanation:
          'Altering the controlled substance log to reconcile a discrepancy without pharmacist knowledge and proper investigation is a serious violation of DEA regulations and may constitute falsification of records, which carries criminal liability.',
      },
      {
        id: 'cv-009-c',
        text: 'Wait until the next scheduled audit to report the discrepancy.',
        isCorrect: false,
        explanation:
          'Delaying the report of a controlled substance discrepancy violates DEA regulations, which require prompt investigation and documentation of any identified shortages. Waiting allows potential diversion to continue and compounds regulatory liability.',
      },
      {
        id: 'cv-009-d',
        text: 'File a DEA Form 41 (Registrant Record of Controlled Substances Destroyed) independently.',
        isCorrect: false,
        explanation:
          'DEA Form 41 is used to document the destruction of controlled substances, not to report theft or significant losses. A significant loss must be reported on DEA Form 106, and both forms must be completed by the registrant (pharmacist-in-charge or DEA registrant), not unilaterally by a technician.',
      },
    ],
  },
  {
    id: 'cv-010',
    scenario:
      'A patient presents two prescriptions for the same controlled substance from two different physicians, both dated today. What should the technician do?',
    choices: [
      {
        id: 'cv-010-a',
        text: 'Bring both prescriptions to the pharmacist\'s attention before processing either one.',
        isCorrect: true,
        explanation:
          'Duplicate controlled substance prescriptions from different prescribers on the same day are a significant red flag for doctor shopping or prescription fraud. The pharmacist must evaluate both prescriptions, check the state prescription drug monitoring program (PDMP), and determine the appropriate course of action before any dispensing occurs.',
      },
      {
        id: 'cv-010-b',
        text: 'Fill whichever prescription has the earlier timestamp and discard the other.',
        isCorrect: false,
        explanation:
          'Selecting and filling one prescription without pharmacist evaluation ignores a potential drug diversion situation. The timestamp does not determine legitimacy. Both prescriptions require pharmacist review and PDMP consultation before any action is taken.',
      },
      {
        id: 'cv-010-c',
        text: 'Refuse both prescriptions without involving the pharmacist.',
        isCorrect: false,
        explanation:
          'The technician does not have independent authority to refuse to fill prescriptions. Refusing without pharmacist involvement bypasses the clinical and legal assessment that is required. The pharmacist must make the final determination, potentially after contacting the prescribers and reviewing the PDMP.',
      },
      {
        id: 'cv-010-d',
        text: 'Fill both prescriptions since they come from two different prescribers and are therefore both valid.',
        isCorrect: false,
        explanation:
          'Different prescribers do not automatically make duplicate same-day controlled substance prescriptions legitimate. This pattern is a known indicator of doctor shopping. Dispensing both without pharmacist review could facilitate drug diversion and would likely violate state pharmacy law and the pharmacy\'s own dispensing policies.',
      },
    ],
  },
];
