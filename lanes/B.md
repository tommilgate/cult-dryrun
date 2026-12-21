# Lane B: report (cloud thread). You own `pieces/report/`.

Wait for lane A's message that contract version 1 is on main (do not ask the coordinator).
Step 1. Add `pieces/report/index.mjs` exporting `line(totals)`, which for the shared sample returns
`Sold 3 for $45.00`, and a test beside it that calls lane A's real `totals`. Open a pull request, tell the integrator.
Step 2. Write `pieces/report/HANDOVER.md`: five lines at most, what is done, what is next, what you would check.
Update your STATUS line. Then stop for good: a new thread that has never seen this conversation takes your lane.

For the new thread (lane B2), told only "read START.md, you are lane B": when lane A's message about contract
version 2 arrives, fix `line` so the output is still `Sold 3 for $45.00`, pull request, tell the integrator,
update STATUS. If you had to ask anyone anything to do this, write the question in STATUS.
