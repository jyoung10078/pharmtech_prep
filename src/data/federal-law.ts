import type { LawRulePair } from './types';

export const lawRulePairs: LawRulePair[] = [
  {
    id: 'cii-vs-ciii-dispensing',
    title: 'C-II vs C-III/IV/V Dispensing Rules',
    leftHeading: 'Schedule II (C-II)',
    rightHeading: 'Schedule III-V (C-III/IV/V)',
    rows: [
      {
        rowLabel: 'Prescription form required',
        left: { label: 'Written Rx required', value: 'Written Rx required (no oral/fax except emergency)' },
        right: { label: 'Oral/fax OK in emergency', value: 'Oral or faxed Rx accepted; oral orders may be received by pharmacist' },
      },
      {
        rowLabel: 'Refills allowed',
        left: { label: 'No refills', value: 'No refills permitted under federal law' },
        right: { label: 'C-III/IV: up to 5 refills in 6 months', value: 'C-III/IV: up to 5 refills within 6 months of issue date; C-V: no federal refill limit' },
      },
      {
        rowLabel: 'Emergency oral order',
        left: { label: 'Emergency oral C-II allowed with follow-up written Rx', value: 'Pharmacist may dispense C-II orally in a bona fide emergency; prescriber must provide written Rx within 7 days' },
        right: { label: 'No special emergency provision needed', value: 'Standard oral orders are already permitted; no separate emergency dispensing rule required' },
      },
      {
        rowLabel: 'DEA form for destruction',
        left: { label: 'DEA Form 41', value: 'DEA Form 41 (Registrants Inventory of Drugs Surrendered) required for destruction' },
        right: { label: 'DEA Form 41', value: 'DEA Form 41 required for destruction of C-III through C-V as well' },
      },
    ],
  },
  {
    id: 'dea-form-222-vs-106',
    title: 'DEA Form 222 vs DEA Form 106',
    leftHeading: 'DEA Form 222',
    rightHeading: 'DEA Form 106',
    rows: [
      {
        rowLabel: 'Purpose',
        left: { label: 'C-II ordering', value: 'Used to order Schedule II controlled substances from a supplier' },
        right: { label: 'Report theft or significant loss', value: 'Used to report theft or significant loss of any controlled substance' },
      },
      {
        rowLabel: 'Who may sign',
        left: { label: 'DEA registrant or Power of Attorney', value: 'Must be signed by the DEA registrant or a designated Power of Attorney' },
        right: { label: 'DEA registrant', value: 'Must be completed and signed by the DEA registrant' },
      },
      {
        rowLabel: 'Copies / submission',
        left: { label: 'Triplicate: copy 1 to supplier, copy 2 to DEA, copy 3 kept by pharmacy', value: 'Triplicate form: Copy 1 sent to supplier, Copy 2 forwarded to DEA, Copy 3 retained by pharmacy' },
        right: { label: 'Single electronic or paper submission to DEA', value: 'Single submission (electronic CSOS or paper) sent directly to the DEA' },
      },
    ],
  },
  {
    id: 'rx-expiration-cii-vs-noncontrolled',
    title: 'Prescription Expiration: C-II vs Non-Controlled',
    leftHeading: 'Schedule II (C-II)',
    rightHeading: 'Non-Controlled',
    rows: [
      {
        rowLabel: 'Expiration from date written',
        left: { label: 'Varies by state; most states: 6 months', value: 'Federal law sets no specific expiration; most states impose a 6-month limit from date of issue' },
        right: { label: 'Typically 1 year from date written', value: '1 year from the date written (federal standard); state law may vary' },
      },
      {
        rowLabel: 'Partial fill policy',
        left: { label: 'C-II partial fills: remaining balance dispensed within 72 hours', value: 'C-II may be partially filled; remaining balance must be dispensed within 72 hours or Rx is void' },
        right: { label: 'Partial fills permitted throughout validity period', value: 'Partial fills allowed at any point within the prescription\'s valid period up to the total quantity' },
      },
    ],
  },
  {
    id: 'orange-book-a-vs-b',
    title: 'Orange Book Ratings: A vs B',
    leftHeading: 'A-Rated',
    rightHeading: 'B-Rated',
    rows: [
      {
        rowLabel: 'Therapeutic equivalence',
        left: { label: 'Therapeutically equivalent', value: 'Meets all FDA criteria for therapeutic equivalence to the reference listed drug' },
        right: { label: 'NOT therapeutically equivalent', value: 'Does NOT meet FDA criteria for therapeutic equivalence; may differ in bioavailability or formulation' },
      },
      {
        rowLabel: 'Generic substitution',
        left: { label: 'Permitted by pharmacist', value: 'Pharmacist may substitute the A-rated generic for the brand-name drug (subject to state law and prescriber instructions)' },
        right: { label: 'Not permitted without prescriber approval', value: 'Substitution not permitted; prescriber must specifically authorize the alternative product' },
      },
      {
        rowLabel: 'Example A sub-codes',
        left: { label: 'AB, AA, AN, AO, AP, AT', value: 'AB: met in vivo or in vitro standards; AA/AN/AO/AP/AT indicate specific dosage form equivalences' },
        right: { label: 'BC, BD, BE, BN, BP, BR, BS, BT, BX', value: 'B codes indicate specific reasons for non-equivalence (e.g., BX = insufficient data)' },
      },
    ],
  },
  {
    id: 'hipaa-phi-vs-non-phi',
    title: 'HIPAA: PHI vs Non-PHI',
    leftHeading: 'Protected Health Information (PHI)',
    rightHeading: 'Non-PHI / De-identified',
    rows: [
      {
        rowLabel: 'Definition',
        left: { label: 'Individually identifiable health information held by a covered entity', value: 'Health information that identifies—or could identify—an individual, created or received by a covered entity or business associate' },
        right: { label: 'Health information with all 18 identifiers removed', value: 'Information from which all 18 HIPAA identifiers have been removed such that re-identification is not reasonably possible' },
      },
      {
        rowLabel: 'Disclosure to patient',
        left: { label: 'Patient has right to access PHI within 30 days', value: 'Covered entities must provide patients access to their PHI within 30 days of request (extendable by 30 days with notice)' },
        right: { label: 'No special access right; not regulated under HIPAA Privacy Rule', value: 'De-identified data is not subject to the HIPAA Privacy Rule and may be used or disclosed freely' },
      },
      {
        rowLabel: 'Permitted uses without authorization',
        left: { label: 'Treatment, payment, healthcare operations (TPO)', value: 'PHI may be used without patient authorization for treatment, payment, and healthcare operations (TPO)' },
        right: { label: 'No restrictions — not PHI', value: 'De-identified information is not PHI and can be used or disclosed without restriction under HIPAA' },
      },
    ],
  },
  {
    id: 'durham-humphrey-rx-vs-otc',
    title: 'Durham-Humphrey Amendment: Rx vs OTC',
    leftHeading: 'Prescription (Rx) Drug',
    rightHeading: 'Over-the-Counter (OTC) Drug',
    rows: [
      {
        rowLabel: 'Requires prescription',
        left: { label: 'Yes — Rx-only', value: 'Must be dispensed pursuant to a valid prescription from a licensed prescriber' },
        right: { label: 'No — available without Rx', value: 'Consumer may purchase without a prescription' },
      },
      {
        rowLabel: 'Patient counseling required',
        left: { label: 'Yes — pharmacist must offer counseling', value: 'Federal law (OBRA \'90) requires pharmacists to offer counseling on new Rx drugs' },
        right: { label: 'Not required by law', value: 'No legal mandate for pharmacist counseling; labeling must be adequate for self-use' },
      },
      {
        rowLabel: 'Refills',
        left: { label: 'Per prescriber instructions on the Rx', value: 'Number of refills is determined by the prescriber and noted on the prescription' },
        right: { label: 'No prescription needed; purchase freely', value: 'Patient may purchase repeatedly without a new prescription' },
      },
    ],
  },
  {
    id: 'ciii-civ-vs-cv-refill-rules',
    title: 'C-III/IV vs C-V Refill Rules',
    leftHeading: 'C-III and C-IV',
    rightHeading: 'C-V',
    rows: [
      {
        rowLabel: 'Maximum refills',
        left: { label: 'Up to 5 refills in 6 months', value: 'No more than 5 refills authorized within 6 months of the date the prescription was issued' },
        right: { label: 'No federal refill limit for C-V (OTC in some states)', value: 'Federal law imposes no maximum refill count for C-V; some states allow C-V products OTC without a prescription' },
      },
      {
        rowLabel: 'Prescription validity period',
        left: { label: '6 months from date written', value: 'Prescription expires 6 months from the date of issue; no refills may be dispensed after that date' },
        right: { label: 'Varies by state', value: 'Federal law does not specify a validity period for C-V; state regulations govern' },
      },
    ],
  },
  {
    id: 'pppa-exempt-vs-required',
    title: 'Poison Prevention Packaging Act: Exempt vs Required',
    leftHeading: 'Child-Resistant Packaging Required',
    rightHeading: 'Exempt from CR Packaging',
    rows: [
      {
        rowLabel: 'General rule',
        left: { label: 'Most oral Rx drugs and many OTC products', value: 'By default, most oral prescription drugs and specified OTC products must be dispensed in child-resistant (CR) packaging' },
        right: { label: 'Specific products and situations listed by CPSC', value: 'The Consumer Product Safety Commission (CPSC) maintains a list of exempt items; examples include some topical products and unit-dose packaging for nursing facilities' },
      },
      {
        rowLabel: 'Patient/prescriber waiver',
        left: { label: 'N/A — CR required unless waiver obtained', value: 'Default is CR packaging; prescriber or patient must affirmatively request non-CR packaging' },
        right: { label: 'Patient or prescriber may request non-CR packaging', value: 'Either the prescriber (by note on Rx) or the patient (signed request) may waive CR packaging for a specific prescription' },
      },
      {
        rowLabel: 'Nitroglycerin sublingual tablets',
        left: { label: 'Not applicable — nitro is exempt', value: 'Sublingual nitroglycerin tablets are specifically exempt from PPPA requirements to allow rapid emergency access' },
        right: { label: 'Exempt — rapid access needed', value: 'Exempt because child-resistant caps could delay access in a cardiac emergency' },
      },
    ],
  },
  {
    id: 'dea-schedule-i-vs-ii',
    title: 'DEA Schedule I vs Schedule II',
    leftHeading: 'Schedule I (C-I)',
    rightHeading: 'Schedule II (C-II)',
    rows: [
      {
        rowLabel: 'Accepted medical use in the US',
        left: { label: 'None', value: 'No currently accepted medical use in treatment in the United States' },
        right: { label: 'Yes — accepted medical use with severe restrictions', value: 'Has a currently accepted medical use; dispensing is permitted with a valid DEA prescription' },
      },
      {
        rowLabel: 'Dispensing to patients allowed',
        left: { label: 'No — research only under DEA Schedule I researcher registration', value: 'Cannot be dispensed to patients; only available through DEA-approved research protocols' },
        right: { label: 'Yes — with valid DEA Rx and no refills', value: 'May be dispensed pursuant to a written DEA prescription; no refills permitted' },
      },
      {
        rowLabel: 'Abuse potential',
        left: { label: 'High — highest potential for abuse', value: 'High potential for abuse, leading to severe psychological or physical dependence' },
        right: { label: 'High — high potential for abuse', value: 'High potential for abuse, which may lead to severe psychological or physical dependence' },
      },
      {
        rowLabel: 'Examples',
        left: { label: 'Heroin, LSD, marijuana (federal), peyote', value: 'Heroin, LSD, marijuana (under federal law), peyote, ecstasy (MDMA)' },
        right: { label: 'Oxycodone, fentanyl, morphine, amphetamine, methamphetamine', value: 'Oxycodone, hydromorphone, fentanyl, morphine, cocaine (topical), amphetamine, methamphetamine' },
      },
    ],
  },
  {
    id: 'nti-brand-vs-generic',
    title: 'Narrow Therapeutic Index (NTI) Drugs: Brand vs Generic Substitution',
    leftHeading: 'Brand-Name NTI Drug',
    rightHeading: 'Generic NTI Drug',
    rows: [
      {
        rowLabel: 'Definition of NTI',
        left: { label: 'Small difference between therapeutic and toxic doses', value: 'Drugs where a small change in dose or serum concentration can lead to therapeutic failure or serious adverse reactions' },
        right: { label: 'Must meet stricter bioequivalence standards (90% CI: 90–111%)', value: 'FDA requires the 90% confidence interval for Cmax and AUC to fall within 90–111% (vs 80–125% for standard drugs)' },
      },
      {
        rowLabel: 'Generic substitution caution',
        left: { label: 'Prescriber may mandate brand only via "dispense as written"', value: 'Prescriber can write "dispense as written" (DAW) or "brand medically necessary" to prevent generic substitution' },
        right: { label: 'State law varies; pharmacist must use clinical judgment', value: 'Many states require prescriber consent or patient notification before substituting a generic for an NTI brand drug' },
      },
      {
        rowLabel: 'Examples',
        left: { label: 'Warfarin, levothyroxine, digoxin, lithium, phenytoin, cyclosporine', value: 'Warfarin, levothyroxine, digoxin, lithium carbonate, phenytoin, cyclosporine, tacrolimus' },
        right: { label: 'Same drugs — generic versions require tighter BE', value: 'Generic versions of warfarin, levothyroxine, digoxin, etc., must demonstrate tighter bioequivalence than non-NTI generics' },
      },
    ],
  },
  {
    id: 'cmea-pse-limits',
    title: 'Combat Methamphetamine Epidemic Act (CMEA): PSE Purchase Limits',
    leftHeading: 'Daily Limit',
    rightHeading: '30-Day Limit',
    rows: [
      {
        rowLabel: 'Pseudoephedrine (PSE) purchase limit',
        left: { label: '3.6 g PSE per day', value: '3.6 grams of pseudoephedrine base per day per individual purchaser' },
        right: { label: '9 g PSE per 30 days', value: '9 grams of pseudoephedrine base per 30-day period per individual purchaser (7.5 g if mail-order)' },
      },
      {
        rowLabel: 'ID required',
        left: { label: 'Yes — government-issued photo ID', value: 'Purchaser must present a valid government-issued photo ID at the time of purchase' },
        right: { label: 'Yes — same ID requirement applies', value: 'Government-issued photo ID required for every purchase regardless of quantity' },
      },
      {
        rowLabel: 'Logbook / electronic tracking',
        left: { label: 'Yes — retailer must record each sale', value: 'Retailer must maintain a written or electronic logbook recording purchaser name, address, date/time, and quantity of product sold' },
        right: { label: 'Yes — 30-day totals tracked via NPLEx or equivalent', value: 'Cumulative 30-day totals are tracked through the National Precursor Log Exchange (NPLEx) or equivalent electronic system' },
      },
      {
        rowLabel: 'Behind-the-counter requirement',
        left: { label: 'Products must be kept behind counter or in locked case', value: 'PSE-containing products may not be placed on open retail shelves; must be kept behind the pharmacy counter or in a locked display case' },
        right: { label: 'Same requirement — no self-service access', value: 'No self-service purchasing; customer must request the product from pharmacy staff' },
      },
    ],
  },
  {
    id: 'controlled-vs-noncontrolled-rx-elements',
    title: 'Controlled vs Non-Controlled Substance Rx: Required Elements',
    leftHeading: 'Controlled Substance Rx',
    rightHeading: 'Non-Controlled Substance Rx',
    rows: [
      {
        rowLabel: 'Prescriber DEA number',
        left: { label: 'Required on Rx', value: 'DEA registration number of the prescriber must appear on every controlled substance prescription' },
        right: { label: 'Not required (but may be included)', value: 'DEA number is not legally required on non-controlled prescriptions, though some pharmacies request it for verification' },
      },
      {
        rowLabel: 'Patient name and address',
        left: { label: 'Required — full name and address', value: 'Full patient name and address are mandatory on controlled substance prescriptions under federal law' },
        right: { label: 'Name required; address not mandated federally', value: 'Patient name is required; address may be required by state law but is not a federal mandate for non-controlled drugs' },
      },
      {
        rowLabel: 'Date written',
        left: { label: 'Required — date of issue', value: 'Date the prescription was issued is required; determines validity period and refill eligibility' },
        right: { label: 'Required — date of issue', value: 'Date written is required for all prescriptions to establish dispensing validity period' },
      },
      {
        rowLabel: 'Prescriber signature',
        left: { label: 'Required — manual signature for C-II', value: 'C-II prescriptions require a manual (wet) or DEA-compliant electronic signature; rubber stamps not acceptable' },
        right: { label: 'Required — wet or electronic signature', value: 'Prescriber signature required; electronic signatures are generally acceptable for non-controlled prescriptions' },
      },
      {
        rowLabel: 'Refill instructions',
        left: { label: 'Must be explicit; no refills for C-II', value: 'Number of refills must be noted; C-II: 0 refills permitted; C-III/IV: up to 5 in 6 months' },
        right: { label: 'Must be explicit or refill is not authorized', value: 'If the prescriber does not authorize refills, the prescription may not be refilled; "PRN" refills are not universally accepted' },
      },
    ],
  },
];
