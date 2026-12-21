# Contract, version 2

Owner: lane A. A change here is a pull request by lane A that also bumps the version and tells every lane.

`pieces/sales/index.mjs` exports `totals(orders)`.

- `orders`: an array of `{ qty: number, price: number }` (price in dollars).
- returns `{ sold: number, valueCents: number }`: `sold` is the sum of qty, `valueCents` the sum of qty × price in
  whole cents (an integer). Version 1's `value` (dollars) is gone.

`fixtures/orders.json` holds the shared sample: `[{"qty":2,"price":15},{"qty":1,"price":15}]`, so
`totals` gives `{ sold: 3, valueCents: 4500 }`.

`contract.test.mjs` at the root checks the line above. Every lane's pull request must pass it.

Changed in version 2 (lane A): `value` (dollars) became `valueCents` (whole cents). `orders` input is unchanged.
