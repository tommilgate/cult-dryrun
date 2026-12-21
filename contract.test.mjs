import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { totals } from "./pieces/sales/index.mjs";

test("contract: totals of the shared sample", () => {
  const orders = JSON.parse(readFileSync(new URL("./fixtures/orders.json", import.meta.url)));
  const t = totals(orders);
  assert.equal(t.sold, 3);
  // version 2: valueCents in whole cents; version 1's `value` is gone.
  assert.equal(t.valueCents, 4500);
  assert.equal(t.value, undefined);
});
