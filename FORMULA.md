# One-Shot TypeScript Prompt Formula

The text a developer pastes to an AI coding agent to produce a clean,
zero-bug TypeScript app in a single pass. 979 characters — paste it as
written, fill the three placeholders, and the agent knows its role, its
hard limits, how to build, how to verify, and what proof it owes you
before it calls the app shipped.

## The formula

```text
ROLE: You are a senior TypeScript engineer. Ship {APP}, {FEATURES}, on {STACK} in ONE pass.
HARD RULES: strict TS (strict:true); no any, no `as any`, no @ts-ignore, no non-null `!`; every function typed in and out; every error handled explicitly, no silent catch, no swallowed rejection; deterministic: no unseeded random, no wall-clock; no TODO, no dead code, no stub logic.
BUILD: spec first (inputs, outputs, edge cases), then frozen tests (one per feature + edge case, written before the code, never weakened), then the smallest code that passes them. Shipped: src/, tests/, README.md.
AMBIGUITY: ask max 3 questions; then assume the simplest, log it in ASSUMPTIONS.md.
GATE: run all in order, re-run ALL after any fix (max 3 rounds, then STOP: report blocker + tried + failing output): 1) tsc --noEmit: 0 errors 2) lint: 0 warnings 3) npm test: all green 4) run the app end-to-end once.
PROOF before done: paste the 4 gate outputs + run commands. No proof = not shipped.
```

## Why each line is there

| Line | What it buys you |
|---|---|
| ROLE | Sets the agent's standard (senior engineer, production) and the one-pass contract — no "I'll fix it later" drift. |
| HARD RULES | Concrete, checkable constraints. Every ban (`any`, `as any`, `@ts-ignore`, `!`) is something a type-checker or a grep can verify, so the rule cannot be argued around. Explicit error handling and determinism close the two most common sources of "works on my machine" bugs. |
| BUILD | Spec-first, then **frozen tests** written before the code and never weakened. A test the builder can edit is not a test — this is the single highest-leverage line in the formula. Naming the shipped tree (`src/`, `tests/`, `README.md`) makes "done" checkable without opening the code. |
| AMBIGUITY | Unclear specs are the most common one-shot failure mode. Three questions max, then the agent assumes the simplest reading and writes each assumption down — so a wrong guess is visible and fixable instead of silent. |
| GATE | Four gates in order, with the re-run-all rule: a fix that breaks a different gate is caught, not shipped. The 3-round cap plus the stop contract (blocker + what was tried + the exact failing output) stops the agent looping forever and forces it to surface the blocker instead of editing blindly. |
| PROOF | "Done" is defined by evidence, not by the agent's confidence: the four gate outputs plus the exact commands to reproduce them. |

## How to use it

1. Run the program to get the formula:
   ```sh
   node main.ts
   ```
2. Fill in `{APP}`, `{FEATURES}`, `{STACK}` — or let the program do it:
   ```sh
   node main.ts --app "Todo API" --features "CRUD, auth" --stack "Node 22 + Express"
   ```
3. Paste the output to your AI coding agent, in a fresh session, as the
   first message. Answer its questions about the spec; do not negotiate
   the HARD RULES or the GATE.
4. Accept the app only when the PROOF arrives: the four gate outputs plus
   the commands that reproduce them. No proof = not shipped.

## Worked example

See [EXAMPLE.md](EXAMPLE.md): the formula filled in for a tiny CLI app
(a unit converter), and what the agent's proof looks like when it is done.

## Design notes

This formula is distilled from a cross-model best-practice stack
(spec-first in a fresh session, frozen tests, seven independent
verification layers, cross-model review, written go/no-go gate) compressed
into the smallest text that still enforces each layer. Prose is the
weakest enforcement — so every rule here is written so a tool can check
it: `tsc`, a linter, a test runner, a grep for `any` / `TODO`, and a
human reading four gate outputs.
