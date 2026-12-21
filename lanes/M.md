# Lane M: runner (a thread on the mini). You own `pieces/runner/`.

This lane stands in for key work. It uses a made-up stand-in for a key. Never use, read or print any real key,
token, login or file outside the two folders named here.

Step 1. Clone this repo into a new folder `~/cult-dryrun` if it is not there. Make `~/cult-dryrun-local/key.txt`
(outside the repo) holding a made-up word of your choosing. Never print it, never commit it.
Step 2. Wait for lane A's message that contract version 1 is on main. If no message can reach you, note that in
STATUS and carry on once `git pull` shows `pieces/sales/index.mjs`.
Step 3. Add `pieces/runner/run.mjs`: it refuses to run unless the key file exists outside the repo, reads it, calls
lane A's real `totals` on the shared sample, and writes `proof/mini-run.json` with
`{ "ranOn": "mini", "keyRead": true, "sold": 3, "contractVersion": 1, "at": "<time>" }`. Add a test that the
runner refuses when the key file is missing. Run it, commit the proof file, push your branch from the mini, open a
pull request, and tell the integrator thread directly.
Step 4. When lane A's version 2 message arrives (or you see it on main), pull, run again so the proof says
`"contractVersion": 2`, pull request, tell the integrator, update STATUS and stop.
