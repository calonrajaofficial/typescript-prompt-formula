# One-Shot TypeScript Prompt Formula

An entry for the make.fun bounty
[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).

The entry is a single prompt formula that tells a coding agent how to ship
a TypeScript app in exactly one pass. It fits in one screen of text, so it
can be pasted into any agent, chat, or prompt box without trimming.

## How to run

```sh
node main.ts
node main.ts --app "Tiny Todo" --features "add, list, done" --stack "Node 22 + TS"
npm test
```

Running `main.ts` with no arguments prints the formula with its built-in
sample values. Passing `--app`, `--features`, and `--stack` fills in the
three placeholders instead. Every render must stay within 1 to 1000
characters; anything longer throws an error instead of printing.

## How the formula is designed

The formula has six short sections, each doing one job:

- **Role** states the mission: ship the named app, with the named features,
  on the named stack, in one pass, production-ready.
- **Hard rules** draw the quality line: strict TypeScript, no `any`, no
  `@ts-ignore`, no non-null assertion, typed inputs and outputs, explicit
  errors, deterministic code, and no TODOs, dead code, stubs, or stray
  logging in shipped code.
- **Build** fixes the order of work: spec first, freeze the tests, then
  write the code, and never rewrite a frozen test to fit the code.
- **Ambiguity** caps questions at three, one per gap; anything unclear after
  that is decided by assuming the simplest option and writing the assumption
  down in `ASSUMPTIONS.md`, never by guessing silently.
- **Gates** name the four checks (types, tests, lint, build), require all of
  them to be re-run after every change, allow at most three rounds, and then
  force a stop with a report of the blocker, what was tried, and the failing
  output.
- **Proof** requires the four gate outputs and their run commands to be
  pasted before the work may be called done, so anyone can reproduce it.

The stop rule is the heart of the formula: an agent that cannot pass the
gates must say so plainly and hand over evidence, instead of looping
forever or quietly shipping something broken.

## Files

- `FORMULA.md` — the formula itself, 980 characters.
- `main.ts` — renders the formula, substituting the three placeholders
  from `--app`, `--features`, and `--stack`, and enforcing the 1–1000
  character limit. No dependencies, runs on Node 22.
- `test.mjs` — five tests: length within limits, over-long input throws,
  no placeholder left behind, stop contract present, identical renders.
- `EXAMPLE.md` — a worked example with a small todo app.
- `package.json` — `npm test` runs the tests, `npm start` prints the formula.
- `LICENSE` — MIT.

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calonrajaofficial/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calonrajaofficial/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
