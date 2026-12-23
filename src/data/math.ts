import { daysSupply, hourlyRate, micrograms } from "../lib/calculations.ts";
import type { MathProblemTemplate, MathStep } from './types';

export const mathTemplates: MathProblemTemplate[] = [
  // 1. Dose by weight
  {
    id: 'dose-by-weight',
    generateProblem() {
      const dosePerKg = +(Math.random() * 4 + 1).toFixed(1); // 1–5 mg/kg
      const weight = Math.floor(Math.random() * 60 + 40);    // 40–100 kg
      const answer = +(dosePerKg * weight).toFixed(1);
      return {
        statement: `Order: ${dosePerKg} mg/kg. Patient weighs ${weight} kg. How many mg should be administered?`,
        answer,
        tolerance: 0.5,
        unit: 'mg',
        steps: [
          { label: 'Set up', expression: `${dosePerKg} mg/kg × ${weight} kg`, result: `${answer} mg` },
          { label: 'Answer', expression: `${answer} mg`, result: `${answer} mg` },
        ] as MathStep[],
      };
    },
  },

  // 2. Volume to administer
  {
    id: 'volume-to-administer',
    generateProblem() {
      const concentration = +(Math.random() * 9 + 1).toFixed(1); // 1–10 mg/mL
      const orderedDose = Math.floor(Math.random() * 90 + 10);   // 10–100 mg
      const answer = +(orderedDose / concentration).toFixed(2);
      return {
        statement: `Drug available: ${concentration} mg/mL. Order: ${orderedDose} mg. How many mL should be administered?`,
        answer,
        tolerance: 0.1,
        unit: 'mL',
        steps: [
          { label: 'Formula', expression: 'mL = ordered dose ÷ concentration', result: '' },
          { label: 'Substitute', expression: `${orderedDose} mg ÷ ${concentration} mg/mL`, result: `${answer} mL` },
        ] as MathStep[],
      };
    },
  },

  // 3. IV flow rate (mL/hr)
  {
    id: 'iv-flow-rate-ml-hr',
    generateProblem() {
      const volume = Math.floor(Math.random() * 900 + 100); // 100–1000 mL
      const hours = Math.floor(Math.random() * 7 + 1);      // 1–8 hr
      const answer = hourlyRate(volume, hours);
      return {
        statement: `Infuse ${volume} mL over ${hours} hour${hours === 1 ? '' : 's'}. What is the IV flow rate in mL/hr?`,
        answer,
        tolerance: 0.1,
        unit: 'mL/hr',
        steps: [
          { label: 'Formula', expression: 'Rate (mL/hr) = Volume (mL) ÷ Time (hr)', result: '' },
          { label: 'Substitute', expression: `${volume} mL ÷ ${hours} hr`, result: `${answer} mL/hr` },
        ] as MathStep[],
      };
    },
  },

  // 4. IV drop rate (gtt/min)
  {
    id: 'iv-drop-rate-gtt-min',
    generateProblem() {
      const volume = Math.floor(Math.random() * 450 + 50);         // 50–500 mL
      const timeMin = Math.floor(Math.random() * 100 + 20) * 5;   // 100–600 min (multiples of 5)
      const dropFactor = [10, 15, 20, 60][Math.floor(Math.random() * 4)];
      const answer = +(volume * dropFactor / timeMin).toFixed(1);
      return {
        statement: `Infuse ${volume} mL over ${timeMin} minutes using a drop factor of ${dropFactor} gtt/mL. What is the drip rate in gtt/min?`,
        answer,
        tolerance: 0.1,
        unit: 'gtt/min',
        steps: [
          { label: 'Formula', expression: 'gtt/min = (Volume × Drop factor) ÷ Time (min)', result: '' },
          { label: 'Substitute', expression: `(${volume} mL × ${dropFactor} gtt/mL) ÷ ${timeMin} min`, result: `${answer} gtt/min` },
        ] as MathStep[],
      };
    },
  },

  // 5. Percent concentration
  {
    id: 'percent-concentration',
    generateProblem() {
      const volumeMl = Math.floor(Math.random() * 450 + 50);     // 50–500 mL
      const percent = +(Math.random() * 9 + 1).toFixed(1);       // 1–10%
      const answer = +(volumeMl * percent / 100).toFixed(2);
      return {
        statement: `How many grams of drug are in ${volumeMl} mL of a ${percent}% solution?`,
        answer,
        tolerance: 0.1,
        unit: 'g',
        steps: [
          { label: 'Recall', expression: 'X% means X g per 100 mL', result: '' },
          { label: 'Set up', expression: `${percent} g/100 mL × ${volumeMl} mL`, result: `${answer} g` },
        ] as MathStep[],
      };
    },
  },

  // 6. Days supply
  {
    id: 'days-supply',
    generateProblem() {
      const tabsPerDose = Math.floor(Math.random() * 2 + 1); // 1–2 tabs
      const dosesPerDay = [1, 2, 3, 4][Math.floor(Math.random() * 4)];
      const totalQty = Math.floor(Math.random() * 7 + 3) * tabsPerDose * dosesPerDay; // whole days
      const answer = daysSupply(totalQty, tabsPerDose, dosesPerDay);
      const sigLabel = ['QD', 'BID', 'TID', 'QID'][dosesPerDay - 1];
      return {
        statement: `Dispensed: ${totalQty} tablets. Directions: Take ${tabsPerDose} tablet${tabsPerDose > 1 ? 's' : ''} ${sigLabel}. How many days supply?`,
        answer,
        tolerance: 0.1,
        unit: 'days',
        steps: [
          { label: 'Daily consumption', expression: `${tabsPerDose} tab × ${dosesPerDay} dose/day`, result: `${tabsPerDose * dosesPerDay} tabs/day` },
          { label: 'Days supply', expression: `${totalQty} tabs ÷ ${tabsPerDose * dosesPerDay} tabs/day`, result: `${answer} days` },
        ] as MathStep[],
      };
    },
  },

  // 7. Pediatric dose — Clark's Rule
  {
    id: 'clarks-rule',
    generateProblem() {
      const weightLbs = Math.floor(Math.random() * 100 + 20); // 20–120 lbs
      const adultDose = Math.floor(Math.random() * 450 + 50); // 50–500 mg
      const answer = +(weightLbs / 150 * adultDose).toFixed(1);
      return {
        statement: `A child weighs ${weightLbs} lbs. The adult dose is ${adultDose} mg. Using Clark's Rule, what is the child's dose?`,
        answer,
        tolerance: 0.5,
        unit: 'mg',
        steps: [
          { label: "Clark's Rule", expression: 'Child dose = (Weight in lbs ÷ 150) × Adult dose', result: '' },
          { label: 'Substitute', expression: `(${weightLbs} ÷ 150) × ${adultDose} mg`, result: `${answer} mg` },
        ] as MathStep[],
      };
    },
  },

  // 8. Reconstitution
  {
    id: 'reconstitution',
    generateProblem() {
      const diluent = +(Math.random() * 8 + 2).toFixed(1);         // 2–10 mL diluent added
      const finalVolume = +(diluent + Math.random() * 2 + 0.5).toFixed(1); // slightly larger final vol
      const totalDrug = Math.floor(Math.random() * 900 + 100);     // 100–1000 mg in vial
      const concentration = +(totalDrug / finalVolume).toFixed(2); // mg/mL
      const orderedDose = Math.floor(Math.random() * (totalDrug - 50) + 50); // 50 – totalDrug mg
      const answer = +(orderedDose / concentration).toFixed(2);
      return {
        statement: `Add ${diluent} mL of diluent to the powder vial. Final volume: ${finalVolume} mL, concentration: ${concentration} mg/mL. Order: ${orderedDose} mg. How many mL to draw up?`,
        answer,
        tolerance: 0.1,
        unit: 'mL',
        steps: [
          { label: 'Concentration given', expression: `${concentration} mg/mL`, result: '' },
          { label: 'Volume needed', expression: `${orderedDose} mg ÷ ${concentration} mg/mL`, result: `${answer} mL` },
        ] as MathStep[],
      };
    },
  },

  // 9. Unit conversion mg to mcg
  {
    id: 'mg-to-mcg',
    generateProblem() {
      const mg = +(Math.random() * 9.9 + 0.1).toFixed(2); // 0.1–10 mg
      const answer = micrograms(mg);
      return {
        statement: `Convert ${mg} mg to micrograms (mcg).`,
        answer,
        tolerance: 1,
        unit: 'mcg',
        steps: [
          { label: 'Conversion factor', expression: '1 mg = 1000 mcg', result: '' },
          { label: 'Calculate', expression: `${mg} mg × 1000 mcg/mg`, result: `${answer} mcg` },
        ] as MathStep[],
      };
    },
  },

  // 10. Percentage error
  {
    id: 'percentage-error',
    generateProblem() {
      const actual = Math.floor(Math.random() * 450 + 50);      // 50–500 mg (true value)
      const offset = Math.floor(Math.random() * 40 + 1);        // 1–40 mg error
      const measured = Math.random() > 0.5 ? actual + offset : actual - offset;
      const answer = +(Math.abs(measured - actual) / actual * 100).toFixed(2);
      return {
        statement: `A measured dose is ${measured} mg. The correct dose should be ${actual} mg. What is the percentage error?`,
        answer,
        tolerance: 0.1,
        unit: '%',
        steps: [
          { label: 'Formula', expression: '% error = |measured − true| ÷ true × 100', result: '' },
          { label: 'Substitute', expression: `|${measured} − ${actual}| ÷ ${actual} × 100`, result: `${answer}%` },
        ] as MathStep[],
      };
    },
  },
];
