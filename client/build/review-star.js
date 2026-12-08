// Tähtiarvostelu: hover näyttää 1-5, klikkaus valitsee
const box = document.getElementById("review-stars");
const input = document.getElementById("rating");
const valueText = document.getElementById("review-value");
const label = document.getElementById("review-label");
const form = document.getElementById("review-form");
const submit = form?.querySelector('input[type="submit"]');

if (box && input && valueText && label) {
  const stars = [...box.querySelectorAll(".star-btn")];
  const labels = ["Valitse tähdet", "Huono", "Välttävä", "Hyvä", "Erittäin hyvä", "Erinomainen"];

  // värittää tähdet annettuun arvoon asti
  const paint = (value) => {
    stars.forEach((btn, i) => {
      const on = i < value;
      btn.classList.toggle("text-yellow-400", on);
      btn.classList.toggle("text-gray-300", !on);
    });
    valueText.textContent = value;
    label.textContent = labels[value];
  };

  const selected = () => Number(input.value) || 0;

  // palauttaa näkymän valittuun arvoon
  const render = () => {
    paint(selected());
    if (submit) submit.disabled = selected() < 1;
  };

  stars.forEach((btn) => {
    const value = Number(btn.dataset.value);
    btn.addEventListener("mouseenter", () => paint(value));
    btn.addEventListener("focus", () => paint(value));
    btn.addEventListener("blur", render);
    btn.addEventListener("click", () => {
      input.value = value;
      render();
    });
  });

  box.addEventListener("mouseleave", render);

  // reviews.js nollaa arvon ja lähettää "input"-tapahtuman dialogia avattaessa
  input.addEventListener("input", render);
  form?.addEventListener("reset", () => setTimeout(render));

  render();
}
