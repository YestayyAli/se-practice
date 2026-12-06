export function calculatePenalty({ maxPoints, score, hoursLate }) {
  if (hoursLate < 0 || hoursLate > 72) {
    return {
      finalScore: null,
      status: "invalid_input",
      message: "Enter hours late as a whole number from 0 to 72.",
    };
  }

  if (hoursLate === 0) {
    return {
      finalScore: score,
      status: "on_time",
      message: `Submitted on time: ${score} / ${maxPoints}.`,
    };
  }

  if (hoursLate <= 24) {
    const finalScore = Math.round(score * 0.9);
    return {
      finalScore,
      status: "late_penalty",
      message: `${hoursLate} hours late: 10% penalty, ${finalScore} / ${maxPoints}.`,
    };
  }

  if (hoursLate <= 48) {
    const finalScore = Math.round(score * 0.8);
    return {
      finalScore,
      status: "late_penalty",
      message: `${hoursLate} hours late: 20% penalty, ${finalScore} / ${maxPoints}.`,
    };
  }

  return {
    finalScore: 0,
    status: "too_late",
    message: `More than 48 hours late: not accepted, 0 / ${maxPoints}.`,
  };
}
