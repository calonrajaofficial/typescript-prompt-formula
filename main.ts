// One-shot TypeScript prompt formula.
// Renders the formula template, substituting {APP}, {FEATURES} and
// {STACK} from the command line. The rendered prompt must stay within
// 1 to 1000 characters, or rendering throws instead of printing.

const TEMPLATE = `ROLE: Ship {APP}, {FEATURES}, on {STACK}, in ONE pass. Production-ready, tested, and documented.
HARD RULES: Strict TypeScript. No any, no @ts-ignore, no !. Typed inputs and outputs. Explicit errors, every error path handled. Validate inputs at the boundary. Deterministic code: same input, same output. No TODO, no dead code, no stubs, no console.log in shipped code.
BUILD: Spec first, freeze the tests, then write the code. Never change a frozen test to fit the code. Shipped: src/, tests/, README.md.
AMBIGUITY: Ask at most 3 questions, one per gap. Otherwise assume the simplest option and log every assumption in ASSUMPTIONS.md. Never guess silently.
GATES: Pass all 4 gates: types (tsc --noEmit), tests (npm test), lint (eslint .), build (tsc -b). Re-run ALL gates after every change. Max 3 rounds, then STOP: report the blocker, what was tried, and the failing output.
PROOF: Before done, paste the 4 gate outputs and the run commands, so anyone can reproduce the result.`;

export function renderPrompt(app: string, features: string, stack: string): string {
  const rendered = TEMPLATE.replaceAll("{APP}", app)
    .replaceAll("{FEATURES}", features)
    .replaceAll("{STACK}", stack);
  if (rendered.length < 1 || rendered.length > 1000) {
    throw new Error(
      `rendered prompt is ${rendered.length} characters, must be 1-1000`,
    );
  }
  return rendered;
}

export interface PromptInputs {
  app: string;
  features: string;
  stack: string;
}

export function parseArgs(argv: string[]): PromptInputs {
  const values: Record<string, string> = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) {
      continue;
    }
    const key = arg.slice(2);
    const value = argv[i + 1];
    if (value !== undefined && !value.startsWith("--")) {
      values[key] = value;
      i += 1;
    }
  }
  return {
    app: values.app ?? "Todos",
    features: values.features ?? "list, done",
    stack: values.stack ?? "Node 22",
  };
}

// Only act as a CLI when run directly; importing this module from the
// tests must not print anything or read the test runner's arguments.
const invokedAsScript = process.argv[1]?.endsWith("main.ts") ?? false;
if (invokedAsScript) {
  const inputs = parseArgs(process.argv.slice(2));
  console.log(renderPrompt(inputs.app, inputs.features, inputs.stack));
}
