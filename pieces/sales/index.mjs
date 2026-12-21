// Lane A: sales. Contract version 1 (see CONTRACT.md).
// totals(orders) -> { sold, value }: sold = sum of qty, value = sum of qty × price, in dollars.
export function totals(orders) {
  let sold = 0;
  let value = 0;
  for (const { qty, price } of orders) {
    sold += qty;
    value += qty * price;
  }
  return { sold, value };
}
