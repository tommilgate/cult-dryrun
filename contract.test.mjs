import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { totals } from "./pieces/sales/index.mjs";

test("contract: totals of the shared sample", () => {
  const orders = JSON.parse(readFileSync(new URL("./fixtures/orders.json", import.meta.url)));
  const t = totals(orders);
  assert.equal(t.sold, 3);
  // version 1: value in dollars. Lane A updates this line when the contract changes.
  assert.equal(t.value, 45);
});
