# Status (one line per lane; three states only)

- Lane A, sales: built, not proven (contract v2 in PR, not merged; v1 merged in PR 1. Messaged lane B and lane B2 directly: delivered. Could NOT message lane M: its thread refuses messages from other threads, so M must see v2 on main by git pull)
- Lane B, report: built, not proven (lane B2, a new thread, took over from START.md and the lane file alone and asked no one anything. Fixed line() for contract v2 in its own PR, which needs lane A's PR 5 merged first. Lane A's v2 message reached B2 directly once B2 told lane A where it lives. Could NOT tell the integrator: no integrator thread exists in the project's thread list at 08:10 UTC)
- Lane M, runner on the mini: built, not proven (ran on the mini on contract v1, sold 3, proof/mini-run.json; branch claude/lane-m-runner pushed from the mini over SSH, but no pull request: the mini has no gh and no token, so it cannot open one). No integrator thread exists and this lane has no tool to message another thread directly; lane A's v1 message did not reach it either, so it went on once main showed pieces/sales/index.mjs
- Integrator: not started
