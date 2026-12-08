// One-Shot TypeScript Prompt Formula.
//
// A small program that writes out a reusable prompt formula: the text a
// developer pastes to an AI coding agent to produce a clean, zero-bug
// TypeScript app in a single pass.
//
// Run:  node main.ts
//        node main.ts --app "Todo API" --features "CRUD, auth" --stack "Node 22 + Express"
// The rendered formula is printed to stdout and written to
// /output/entry.txt when /output exists (the make.fun sandbox), otherwise
// to ./entry.txt next to this file.
//
// The formula is a template: with no arguments it prints with its
// placeholders ({APP}, {FEATURES}, {STACK}) intact, ready to fill in.
// The rendered text is always 1-1000 characters, UTF-8, never only
// whitespace — the gate the bounty scores.
//
// Node 22.18+, standard library only, no dependencies, deterministic:
// the same arguments always produce the same bytes.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula. Every line earns its place against what a staff engineer
// weighs before a sprint: (1) a paste-ready formula, not advice; (2)
// concrete engineering constraints, named as non-negotiable; (3) a
// verification loop with proof and a stop contract; (4) an ambiguity
// rule, because unclear specs are the most common one-shot failure;
// (5) a named deliverable structure, so "shipped" is checkable;
// (6) short enough to paste as written.
export const FORMULA_TEMPLATE = [
  "ROLE: You are a senior TypeScript engineer. Ship {APP}, {FEATURES}, on {STACK} in ONE pass.",
  "HARD RULES: strict TS (strict:true); no any, no `as any`, no @ts-ignore, no non-null `!`; every function typed in and out; every error handled explicitly, no silent catch, no swallowed rejection; deterministic: no unseeded random, no wall-clock; no TODO, no dead code, no stub logic.",
  "BUILD: spec first (inputs, outputs, edge cases), then frozen tests (one per feature + edge case, written before the code, never weakened), then the smallest code that passes them. Shipped: src/, tests/, README.md.",
  "AMBIGUITY: ask max 3 questions; then assume the simplest, log it in ASSUMPTIONS.md.",
  "GATE: run all in order, re-run ALL after any fix (max 3 rounds, then STOP: report blocker + tried + failing output): 1) tsc --noEmit: 0 errors 2) lint: 0 warnings 3) npm test: all green 4) run the app end-to-end once.",
  'PROOF before done: paste the 4 gate outputs + run commands. No proof = not shipped.',
].join("\n");

export interface FormulaParams {
  app: string;
  features: string;
  stack: string;
}

export const DEFAULT_PARAMS: FormulaParams = {
  app: "{APP}",
  features: "{FEATURES}",
  stack: "{STACK}",
};

/** Render the formula with the given parameters substituted. */
export function renderFormula(params: Partial<FormulaParams> = {}): string {
  const p: FormulaParams = { ...DEFAULT_PARAMS, ...params };
  return FORMULA_TEMPLATE.replace("{APP}", p.app)
    .replace("{FEATURES}", p.features)
    .replace("{STACK}", p.stack);
}

/** Parse `--app`, `--features`, `--stack`, `--out` from argv. */
export function parseArgs(argv: readonly string[]): Partial<FormulaParams> & { out?: string } {
  const out: Partial<FormulaParams> & { out?: string } = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--app" && i + 1 < argv.length) out.app = argv[++i];
    else if (arg === "--features" && i + 1 < argv.length) out.features = argv[++i];
    else if (arg === "--stack" && i + 1 < argv.length) out.stack = argv[++i];
    else if (arg === "--out" && i + 1 < argv.length) out.out = argv[++i];
  }
  return out;
}

function main(): void {
  const opts = parseArgs(process.argv.slice(2));
  const text = renderFormula(opts);

  // The gate: 1-1000 chars, not only whitespace. Fail loudly, never ship
  // a text the scorer would mark invalid.
  if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
    throw new Error(`formula is ${text.length} chars; must be 1-1000 and non-blank`);
  }

  // The sandbox mounts /output; locally we write beside this file so the
  // program can be run and tested anywhere.
  const outDir = opts.out ?? (existsSync("/output") ? "/output" : ".");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  process.stdout.write(text + "\n");
}

main();
