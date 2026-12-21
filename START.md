# Start here (dry run, throwaway)

This repo is a one-hour test of how lanes work together. It builds nothing real. No client data, no keys, no Meta.

1. Read `CONTRACT.md`. It is the only thing lanes share. Only lane A changes it.
2. Read your lane file in `lanes/`. Touch only your own folder under `pieces/`.
3. Work on your own branch, open a pull request, never push to main. The integrator merges.
4. Tests: `node --test` from the repo root. No packages are installed. Node's built-ins only.
5. Before you stop, update your line in `STATUS.md`. Three states only: works in use / built, not proven / broken.
6. To tell another lane something, message its thread directly. Do not ask the coordinator to pass it on.
   If you cannot message a lane directly, write that in your STATUS line: it is one of the things being tested.
