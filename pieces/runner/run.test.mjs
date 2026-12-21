import test from "node:test";
import assert from "node:assert/strict";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { run } from "./run.mjs";

test("runner refuses when the key file is missing", () => {
  const missing = join(tmpdir(), "cult-dryrun-no-such-key-" + process.pid + ".txt");
  assert.throws(() => run({ keyPath: missing, outPath: null }), /refusing: no key file/);
});

test("runner refuses a key file inside the repo", () => {
  const inside = fileURLToPath(new URL("../../README.md", import.meta.url));
  assert.throws(() => run({ keyPath: inside, outPath: null }), /outside the repo/);
});
