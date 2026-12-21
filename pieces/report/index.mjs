// Lane B: report. Reads lane A's totals (contract version 2: valueCents in whole cents).
// line(totals) -> "Sold <sold> for $<dollars>.<two-digit cents>"
export function line({ sold, valueCents }) {
  const dollars = Math.floor(valueCents / 100);
  const cents = String(valueCents % 100).padStart(2, "0");
  return `Sold ${sold} for $${dollars}.${cents}`;
}
