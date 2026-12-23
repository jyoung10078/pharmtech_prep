export const fields = {
  "days-supply": ["Total tablets", "Tablets per dose", "Doses per day"],
  "mg-to-mcg": ["Mass (mg)"],
  "iv-flow-rate-ml-hr": ["Volume (mL)", "Time (hours)"],
} as const;
export type Calculation = keyof typeof fields;

export function daysSupply(quantity: number, tablets: number, doses: number) {
  return Math.floor(quantity / (tablets * doses));
}

export function micrograms(mg: number) {
  return Math.round(mg * 1000);
}

// Inputs have at most three decimal places. Scale to integers before rounding
// to avoid rounding 2.55 mL/hr down to 2.5 because of floating point error.
export function hourlyRate(volume: number, hours: number) {
  return Math.round((Math.round(volume * 1000) * 10) / Math.round(hours * 1000)) / 10;
}

export function calculate(topic: Calculation, inputs: string[]) {
  if (inputs.length !== fields[topic].length) return null;
  const pattern = topic === "days-supply" ? /^\d{1,6}$/ : /^(?:\d{1,6}(?:\.\d{1,3})?|\.\d{1,3})$/;
  if (!inputs.every(value => pattern.test(value) && Number(value) > 0)) return null;
  const [a, b, c] = inputs.map(Number);
  switch (topic) {
    case "days-supply":
      return `${a} tablets ÷ (${b} tablets/dose × ${c} doses/day) = ${daysSupply(a,b,c)} complete days (rounded down).`;
    case "mg-to-mcg":
      return `${a} mg × 1,000 mcg/mg = ${micrograms(a)} mcg (exact).`;
    case "iv-flow-rate-ml-hr": {
      const rate = hourlyRate(a,b);
      return `${a} mL ÷ ${b} hr ≈ ${rate.toFixed(1)} mL/hr (nearest tenth).`;
    }
  }
}
