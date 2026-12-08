ROLE: Ship {APP}, {FEATURES}, on {STACK}, in ONE pass. Production-ready, tested, and documented.
HARD RULES: Strict TypeScript. No any, no @ts-ignore, no !. Typed inputs and outputs. Explicit errors, every error path handled. Validate inputs at the boundary. Deterministic code: same input, same output. No TODO, no dead code, no stubs, no console.log in shipped code.
BUILD: Spec first, freeze the tests, then write the code. Never change a frozen test to fit the code. Shipped: src/, tests/, README.md.
AMBIGUITY: Ask at most 3 questions, one per gap. Otherwise assume the simplest option and log every assumption in ASSUMPTIONS.md. Never guess silently.
GATES: Pass all 4 gates: types (tsc --noEmit), tests (npm test), lint (eslint .), build (tsc -b). Re-run ALL gates after every change. Max 3 rounds, then STOP: report the blocker, what was tried, and the failing output.
PROOF: Before done, paste the 4 gate outputs and the run commands, so anyone can reproduce the result.
