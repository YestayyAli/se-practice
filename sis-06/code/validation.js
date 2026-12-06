const messages = {
  maxPoints: "Enter max points as a whole number from 1 to 100.",
  score: "Enter a score from 0 to max points.",
  hoursLate: "Enter hours late as a whole number from 0 to 72.",
};

function isWholeNumber(raw) {
  return (
    typeof raw === "string" &&
    raw.trim() !== "" &&
    Number.isInteger(Number(raw))
  );
}

export function validateInput(raw) {
  if (!isWholeNumber(raw.maxPoints)) {
    return { ok: false, message: messages.maxPoints };
  }

  const maxPoints = Number(raw.maxPoints);
  if (maxPoints < 1 || maxPoints > 100) {
    return { ok: false, message: messages.maxPoints };
  }

  if (!isWholeNumber(raw.score)) {
    return { ok: false, message: messages.score };
  }

  const score = Number(raw.score);
  if (score < 0 || score > maxPoints) {
    return { ok: false, message: messages.score };
  }

  if (!isWholeNumber(raw.hoursLate)) {
    return { ok: false, message: messages.hoursLate };
  }

  const hoursLate = Number(raw.hoursLate);
  if (hoursLate < 0 || hoursLate > 72) {
    return { ok: false, message: messages.hoursLate };
  }

  return { ok: true, values: { maxPoints, score, hoursLate } };
}
