# Lane A: sales (cloud thread). You own `pieces/sales/` and `CONTRACT.md`.

Step 1. Copy everything in `/mnt/project-files/roadmap/dryrun/seed/` into the repo root, add
`pieces/sales/index.mjs` with `totals(orders)` as the contract says, and open a pull request. Tell the integrator
thread directly when it is up.
Step 2. Once it is merged, message lanes B and M directly: "contract version 1 is on main".
Step 3. When the integrator tells you all three pieces are merged, change the contract to version 2 in ONE pull
request: `value` becomes `valueCents` (whole cents), and the contract test moves with it. Message lanes B and M
directly with exactly what changed. Do not fix their pieces for them.
Step 4. Update your STATUS line and stop.
