import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { renderPrompt } from "./main.ts";

const FORMULA = readFileSync(new URL("./FORMULA.md", import.meta.url), "utf8");

const SAMPLE_APP = "Todo App";
const SAMPLE_FEATURES = "add, list, done";
const SAMPLE_STACK = "Node 22 + TS";

test("rendered prompt is within 1-1000 characters", () => {
  const out = renderPrompt(SAMPLE_APP, SAMPLE_FEATURES, SAMPLE_STACK);
  assert.ok(out.length >= 1, `prompt is empty, length ${out.length}`);
  assert.ok(out.length <= 1000, `prompt too long, length ${out.length}`);
});

test("an over-long render throws instead of printing", () => {
  assert.throws(
    () => renderPrompt(SAMPLE_APP, "x".repeat(2000), SAMPLE_STACK),
    /1-1000/,
  );
});

test("no placeholder is left unsubstituted", () => {
  const out = renderPrompt(SAMPLE_APP, SAMPLE_FEATURES, SAMPLE_STACK);
  assert.ok(!out.includes("{APP}"), "APP placeholder left in output");
  assert.ok(!out.includes("{FEATURES}"), "FEATURES placeholder left in output");
  assert.ok(!out.includes("{STACK}"), "STACK placeholder left in output");
});

test("the formula carries the stop contract", () => {
  assert.ok(FORMULA.includes("Max 3 rounds"), "formula lacks the round limit");
  assert.ok(FORMULA.includes("STOP"), "formula lacks STOP");
  assert.ok(FORMULA.includes("blocker"), "formula lacks the blocker report");
  assert.ok(
    FORMULA.includes("what was tried"),
    "formula lacks the tried-so-far report",
  );
});

test("two renders with the same inputs are identical", () => {
  const first = renderPrompt(SAMPLE_APP, SAMPLE_FEATURES, SAMPLE_STACK);
  const second = renderPrompt(SAMPLE_APP, SAMPLE_FEATURES, SAMPLE_STACK);
  assert.equal(first, second);
});
