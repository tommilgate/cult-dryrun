import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { totals } from "../sales/index.mjs";
import { line } from "./index.mjs";

test("report: line of lane A's real totals on the shared sample", () => {
  const orders = JSON.parse(readFileSync(new URL("../../fixtures/orders.json", import.meta.url)));
  assert.equal(line(totals(orders)), "Sold 3 for $45.00");
});

test("report: cents are shown with two digits (contract version 2)", () => {
  assert.equal(line({ sold: 1, valueCents: 1505 }), "Sold 1 for $15.05");
  assert.equal(line({ sold: 0, valueCents: 0 }), "Sold 0 for $0.00");
});
