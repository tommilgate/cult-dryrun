// Lane M: runner on the mini. Stands in for work that needs a key.
// Refuses to run unless a key file exists OUTSIDE the repo; never prints or stores the key.
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";
import { totals } from "../sales/index.mjs";

const repoRoot = resolve(fileURLToPath(new URL("../../", import.meta.url)));

export const defaultKeyPath = join(homedir(), "cult-dryrun-local", "key.txt");

function insideRepo(p) {
  const rel = relative(repoRoot, resolve(p));
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

export function contractVersion() {
  const text = readFileSync(join(repoRoot, "CONTRACT.md"), "utf8");
  const m = text.match(/^# Contract, version (\d+)/m);
  if (!m) throw new Error("CONTRACT.md has no version line");
  return Number(m[1]);
}

export function run({ keyPath = process.env.CULT_DRYRUN_KEY || defaultKeyPath, outPath = join(repoRoot, "proof", "mini-run.json") } = {}) {
  if (insideRepo(keyPath)) throw new Error("refusing: key file must live outside the repo");
  if (!existsSync(keyPath)) throw new Error("refusing: no key file outside the repo");
  const key = readFileSync(keyPath, "utf8").trim();
  if (!key) throw new Error("refusing: key file is empty");

  const orders = JSON.parse(readFileSync(join(repoRoot, "fixtures", "orders.json"), "utf8"));
  const { sold } = totals(orders);
  const proof = { ranOn: "mini", keyRead: true, sold, contractVersion: contractVersion(), at: new Date().toISOString() };
  if (outPath) {
    mkdirSync(join(outPath, ".."), { recursive: true });
    writeFileSync(outPath, JSON.stringify(proof, null, 2) + "\n");
  }
  return proof;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const proof = run();
    console.log("wrote proof/mini-run.json:", JSON.stringify(proof));
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
