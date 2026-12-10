import { calculatePenalty } from "./logic.js";
import { validateInput } from "./validation.js";

export function renderResult(result, elements) {
  elements.status.textContent = result.status;
  elements.finalScore.textContent =
    result.finalScore === null ? "" : String(result.finalScore);
  elements.message.textContent = result.message;
}

export function wireForm(form, elements) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const validation = validateInput({
      maxPoints: String(formData.get("maxPoints") ?? ""),
      score: String(formData.get("score") ?? ""),
      hoursLate: String(formData.get("hoursLate") ?? ""),
    });

    if (!validation.ok) {
      renderResult(
        { finalScore: null, status: "invalid_input", message: validation.message },
        elements,
      );
      return;
    }

    renderResult(calculatePenalty(validation.values), elements);
  });
}
