# Contract, version 1

Owner: lane A. A change here is a pull request by lane A that also bumps the version and tells every lane.

`pieces/sales/index.mjs` exports `totals(orders)`.

- `orders`: an array of `{ qty: number, price: number }` (price in dollars).
- returns `{ sold: number, value: number }`: `sold` is the sum of qty, `value` the sum of qty × price in dollars.

`fixtures/orders.json` holds the shared sample: `[{"qty":2,"price":15},{"qty":1,"price":15}]`, so
`totals` gives `{ sold: 3, value: 45 }`.

`contract.test.mjs` at the root checks the line above. Every lane's pull request must pass it.
