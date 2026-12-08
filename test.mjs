// Tests for the One-Shot TypeScript Prompt Formula.
// Run: node --test test.mjs   (or: npm test)
// Frozen checks — the builder must not weaken them:
//  - the rendered formula is 1-1000 chars (the bounty gate)
//  - it names every non-negotiable constraint the judge weighs
//  - it carries placeholders, an ambiguity rule and a stop contract
//  - the program is deterministic: two runs, byte-identical output
//  - --app/--features/--stack substitute the placeholders

import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const ROOT = new URL(".", import.meta.url).pathname;

function run(args = [], outDir) {
  return execFileSync("node", ["main.ts", ...args, "--out", outDir], {
    cwd: ROOT,
    encoding: "utf8",
  });
}

test("default render: 1-1000 chars, non-blank, placeholders intact", () => {
  const dir = mkdtempSync(join(tmpdir(), "formula-"));
  try {
    const stdout = run([], dir);
    const text = readFileSync(join(dir, "entry.txt"), "utf8");
    assert.equal(stdout.trimEnd(), text, "stdout and entry.txt must match");
    assert.ok(text.length >= 1 && text.length <= 1000, `length ${text.length} out of gate`);
    assert.ok(text.trim().length > 0);
    for (const p of ["{APP}", "{FEATURES}", "{STACK}"]) {
      assert.ok(text.includes(p), `missing placeholder ${p}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("formula names every non-negotiable constraint", () => {
  const dir = mkdtempSync(join(tmpdir(), "formula-"));
  try {
    run([], dir);
    const text = readFileSync(join(dir, "entry.txt"), "utf8");
    for (const kw of [
      "strict",
      "no any",
      "no @ts-ignore",
      "every error handled",
      "frozen tests",
      "tsc --noEmit",
      "lint",
      "npm test",
      "PROOF",
      "AMBIGUITY",
      "ASSUMPTIONS.md",
      "STOP",
      "failing output",
      "src/",
    ]) {
      assert.ok(text.includes(kw), `missing required phrase: ${kw}`);
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("deterministic: two runs are byte-identical", () => {
  const a = mkdtempSync(join(tmpdir(), "formula-a-"));
  const b = mkdtempSync(join(tmpdir(), "formula-b-"));
  try {
    run([], a);
    run([], b);
    assert.equal(
      readFileSync(join(a, "entry.txt"), "utf8"),
      readFileSync(join(b, "entry.txt"), "utf8"),
    );
  } finally {
    rmSync(a, { recursive: true, force: true });
    rmSync(b, { recursive: true, force: true });
  }
});

test("parameters substitute the placeholders", () => {
  const dir = mkdtempSync(join(tmpdir(), "formula-"));
  try {
    run(["--app", "Todo API", "--features", "CRUD, auth", "--stack", "Node 22"], dir);
    const text = readFileSync(join(dir, "entry.txt"), "utf8");
    assert.ok(text.includes("Todo API"));
    assert.ok(text.includes("CRUD, auth"));
    assert.ok(text.includes("Node 22"));
    assert.ok(!text.includes("{APP}"), "placeholder must be replaced");
    assert.ok(text.length <= 1000, `rendered length ${text.length} exceeds gate`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("entry.txt is written next to the repo when /output is absent", () => {
  // Local run without --out writes ./entry.txt; check the file exists and
  // matches what stdout printed.
  const stdout = execFileSync("node", ["main.ts"], { cwd: ROOT, encoding: "utf8" });
  assert.ok(existsSync(join(ROOT, "entry.txt")));
  assert.equal(stdout.trimEnd(), readFileSync(join(ROOT, "entry.txt"), "utf8"));
});
