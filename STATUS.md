# Status (one line per lane; three states only)

- Lane A, sales: built, not proven (contract v2 in PR, not merged; v1 merged in PR 1. Messaged lane B and lane B2 directly: delivered. Could NOT message lane M: its thread refuses messages from other threads, so M must see v2 on main by git pull)
- Lane B, report: built, not proven (line() in PR 2, not merged yet; lane A's v1 message reached me directly; could NOT tell the integrator: no integrator thread exists in the project's thread list at 08:07 UTC)
- Lane M, runner on the mini: works in use (v1 proof merged in #4; reran on the mini on contract v2, sold 3, contractVersion 2, branch claude/lane-m-runner-v2 pushed for the integrator to open the PR). No lane could message the mini directly: lane A's and the integrator's word came via the coordinator. On main after v2, lane B's report test fails (not lane M's piece).
- Integrator: not started
