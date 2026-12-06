import assert from "node:assert/strict";
import test from "node:test";
import { calculatePenalty } from "./logic.js";
import { validateInput } from "./validation.js";

function calculateRaw(raw) {
  const validation = validateInput(raw);
  if (!validation.ok) {
    return {
      finalScore: null,
      status: "invalid_input",
      message: validation.message,
    };
  }
  return calculatePenalty(validation.values);
}

const standardInput = { maxPoints: "100", score: "80" };

test("T1 on time keeps the score", () => {
  assert.deepEqual(calculateRaw({ ...standardInput, hoursLate: "0" }), {
    finalScore: 80,
    status: "on_time",
    message: "Submitted on time: 80 / 100.",
  });
});

test("T2 ten hours late applies the 10% penalty", () => {
  assert.deepEqual(calculateRaw({ ...standardInput, hoursLate: "10" }), {
    finalScore: 72,
    status: "late_penalty",
    message: "10 hours late: 10% penalty, 72 / 100.",
  });
});

test("T3 24 hours late stays in the 10% band", () => {
  assert.deepEqual(calculateRaw({ ...standardInput, hoursLate: "24" }), {
    finalScore: 72,
    status: "late_penalty",
    message: "24 hours late: 10% penalty, 72 / 100.",
  });
});

test("T4 25 hours late starts the 20% band", () => {
  assert.deepEqual(calculateRaw({ ...standardInput, hoursLate: "25" }), {
    finalScore: 64,
    status: "late_penalty",
    message: "25 hours late: 20% penalty, 64 / 100.",
  });
});

test("T5 49 hours late is not accepted", () => {
  assert.deepEqual(calculateRaw({ ...standardInput, hoursLate: "49" }), {
    finalScore: 0,
    status: "too_late",
    message: "More than 48 hours late: not accepted, 0 / 100.",
  });
});

test("T6 hoursLate 73 is invalid", () => {
  assert.equal(
    calculateRaw({ ...standardInput, hoursLate: "73" }).status,
    "invalid_input",
  );
});

test("T7 calculating the same input twice gives the same result", () => {
  const raw = { ...standardInput, hoursLate: "10" };
  assert.deepEqual(calculateRaw(raw), calculateRaw(raw));
});

test("T8 an empty score is invalid with the score message", () => {
  assert.deepEqual(calculateRaw({ maxPoints: "100", score: "", hoursLate: "0" }), {
    finalScore: null,
    status: "invalid_input",
    message: "Enter a score from 0 to max points.",
  });
});

test("F2: maxPoints 1e2 is rejected as not a whole number", () => {
  assert.deepEqual(validateInput({ maxPoints: "1e2", score: "80", hoursLate: "0" }), {
    ok: false,
    message: "Enter max points as a whole number from 1 to 100.",
  });
});

test("F1: calculatePenalty rejects negative hoursLate", () => {
  const result = calculatePenalty({ maxPoints: 100, score: 80, hoursLate: -5 });

  assert.equal(result.status, "invalid_input");
  assert.equal(result.finalScore, null);
});
