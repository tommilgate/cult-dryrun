// Lane B: report. Reads lane A's totals (contract version 1: value in dollars).
// line(totals) -> "Sold <sold> for $<value with two decimals>"
export function line({ sold, value }) {
  return `Sold ${sold} for $${value.toFixed(2)}`;
}
