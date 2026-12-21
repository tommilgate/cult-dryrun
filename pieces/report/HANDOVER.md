# Lane B handover (report)
- Done: `line(totals)` in `index.mjs` gives `Sold 3 for $45.00` for the shared sample; `report.test.mjs` calls lane A's real `totals`.
- It reads contract version 1: `value` in dollars, shown with `toFixed(2)`.
- Next: when lane A's contract version 2 message arrives, read `CONTRACT.md` and make `line` give the same output from the new field.
- Check: `node --test` from the repo root passes (contract test and report test).
- Touch only `pieces/report/` and your STATUS line; own branch, pull request, tell the integrator thread directly.
