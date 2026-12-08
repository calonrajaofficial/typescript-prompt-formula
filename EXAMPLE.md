# Worked Example: Tiny Todo

This example shows the formula filled in for a small app, using real
arguments passed to `main.ts`:

```sh
node main.ts --app "Tiny Todo" --features "add, list, done" --stack "Node 22 + TS"
```

The command prints the rendered prompt below. It is 993 characters long,
inside the 1–1000 character limit, and it contains no placeholders: every
`{APP}`, `{FEATURES}`, and `{STACK}` was replaced by the argument values.

```text
ROLE: Ship Tiny Todo, add, list, done, on Node 22 + TS, in ONE pass. Production-ready, tested, and documented.
HARD RULES: Strict TypeScript. No any, no @ts-ignore, no !. Typed inputs and outputs. Explicit errors, every error path handled. Validate inputs at the boundary. Deterministic code: same input, same output. No TODO, no dead code, no stubs, no console.log in shipped code.
BUILD: Spec first, freeze the tests, then write the code. Never change a frozen test to fit the code. Shipped: src/, tests/, README.md.
AMBIGUITY: Ask at most 3 questions, one per gap. Otherwise assume the simplest option and log every assumption in ASSUMPTIONS.md. Never guess silently.
GATES: Pass all 4 gates: types (tsc --noEmit), tests (npm test), lint (eslint .), build (tsc -b). Re-run ALL gates after every change. Max 3 rounds, then STOP: report the blocker, what was tried, and the failing output.
PROOF: Before done, paste the 4 gate outputs and the run commands, so anyone can reproduce the result.
```

To try a different app, change the three arguments and run the command
again. Longer feature lists make the prompt longer; if the rendered text
passes 1000 characters, the program throws an error instead of printing,
which is the formula's own length rule doing its job.
