# Status (one line per lane; three states only)

- Lane A, sales: built, not proven (contract v2 in PR, not merged; v1 merged in PR 1. Messaged lane B and lane B2 directly: delivered. Could NOT message lane M: its thread refuses messages from other threads, so M must see v2 on main by git pull)
- Lane B, report: built, not proven (line() in PR 2, not merged yet; lane A's v1 message reached me directly; could NOT tell the integrator: no integrator thread exists in the project's thread list at 08:07 UTC)
- Lane M, runner on the mini: built, not proven (ran on the mini on contract v1, sold 3, proof/mini-run.json; branch claude/lane-m-runner pushed from the mini over SSH, but no pull request: the mini has no gh and no token, so it cannot open one). No integrator thread exists and this lane has no tool to message another thread directly; lane A's v1 message did not reach it either, so it went on once main showed pieces/sales/index.mjs
- Integrator: not started
