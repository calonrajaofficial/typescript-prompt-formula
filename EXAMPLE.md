# Worked example — unit converter CLI

The formula filled in for a real (tiny) project, exactly as pasted to the
agent. Generated with:

```sh
node main.ts --app "converter" \
  --features "length and weight, --help" \
  --stack "Node 22"
```

```text
ROLE: You are a senior TypeScript engineer. Ship converter, length and weight, --help, on Node 22 in ONE pass.
HARD RULES: strict TS (strict:true); no any, no `as any`, no @ts-ignore, no non-null `!`; every function typed in and out; every error handled explicitly, no silent catch, no swallowed rejection; deterministic: no unseeded random, no wall-clock; no TODO, no dead code, no stub logic.
BUILD: spec first (inputs, outputs, edge cases), then frozen tests (one per feature + edge case, written before the code, never weakened), then the smallest code that passes them. Shipped: src/, tests/, README.md.
AMBIGUITY: ask max 3 questions; then assume the simplest, log it in ASSUMPTIONS.md.
GATE: run all in order, re-run ALL after any fix (max 3 rounds, then STOP: report blocker + tried + failing output): 1) tsc --noEmit: 0 errors 2) lint: 0 warnings 3) npm test: all green 4) run the app end-to-end once.
PROOF before done: paste the 4 gate outputs + run commands. No proof = not shipped.
```

## What "done" looks like for this example

The agent's proof — the part you actually accept — is four short outputs:

```text
$ tsc --noEmit
(no output — 0 errors)

$ npm run lint
(no output — 0 warnings)

$ npm test
5 passing (convert m→km, kg→lb, --help, bad unit, bad number)

$ node main.ts 5 m km
0.005
$ node main.ts 5 parsecs km; echo $?
2
```

Five tests, not fifty: one per feature (length, weight, `--help`) plus one
per edge case (bad unit, bad number). The frozen tests were written before
the converter code, so a passing run means the code met a bar set in
advance — not a bar the agent lowered to fit what it wrote.
