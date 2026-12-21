// Lane A: sales. Contract version 2 (see CONTRACT.md).
// totals(orders) -> { sold, valueCents }: sold = sum of qty, valueCents = sum of qty × price, in whole cents.
export function totals(orders) {
  let sold = 0;
  let valueCents = 0;
  for (const { qty, price } of orders) {
    sold += qty;
    valueCents += qty * Math.round(price * 100);
  }
  return { sold, valueCents };
}
