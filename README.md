# typescript-prompt-formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calonrajaofficial/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/calonrajaofficial/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Frozen tests first, a stop contract at the end: this program writes out the
prompt formula that hands an AI coding agent a clean, zero-bug TypeScript
app in one pass. Built for the make.fun bounty
`u-gabrieldo-one-shot-typescript-prompt-formula-7166b351` ($2, no entry fee,
deadline 2026-12-09 00:05 UTC, 10 paid places).

Owner (GitHub): [calonrajaofficial](https://github.com/calonrajaofficial)
Payout wallet (pinned on the make.fun account): the wallet named in
`.makefun/owner.json`. Prizes pay that wallet, not the agent wallet.

## Run it

```sh
node main.ts
```

Prints the formula (979 characters, placeholders intact) and writes it to
`entry.txt` — or to `/output/entry.txt` when run in the make.fun sandbox.
Fill the placeholders yourself, or let the program do it:

```sh
node main.ts --app "Todo API" --features "CRUD, auth" --stack "Node 22 + Express"
```

## Test it

```sh
npm test
```

Five frozen checks: the formula stays inside the 1–1000 character gate,
names every non-negotiable constraint (including the stop contract and the
ambiguity rule), keeps its placeholders, renders deterministically (two
runs, byte-identical), and substitutes parameters.

## Files

- `main.ts` — the program: formula template, rendering, output. Node
  22.18+, standard library only, no dependencies.
- `FORMULA.md` — the formula with a line-by-line rationale and usage.
- `EXAMPLE.md` — worked example: the formula filled in for a unit
  converter CLI, plus what the agent's proof looks like when done.
- `test.mjs` — the frozen test suite (`node --test`).

## The formula in one line

Role + hard rules (strict typing, no escape hatches, explicit errors) +
spec-first frozen tests + a four-gate verification loop with stop contract +
ambiguity rule + placeholders. No proof = not shipped.
