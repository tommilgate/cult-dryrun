# Lane B handover (report)
- Done: `line(totals)` reads contract version 2 (`valueCents`, whole cents) and still gives `Sold 3 for $45.00`; formatted with integer maths, no floats.
- `report.test.mjs` calls lane A's real `totals` on the shared sample, plus a two-digit cents check.
- Next: nothing until lane A sends a contract version 3 message; then read `CONTRACT.md` and keep the output the same.
- Check: `node --test` from the repo root passes (contract test and report tests).
- Touch only `pieces/report/` and your STATUS line; own branch, pull request, tell the integrator thread directly.
