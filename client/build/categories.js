const productRow = document.getElementById("product-row");
const categoryButtons = document.querySelectorAll("button[data-category-id]");

if (productRow && categoryButtons.length > 0) {
  let selected = null; // valittu kategoria (null = kaikki)

  // viesti, jos kategoriassa ei ole tuotteita
  const noResults = document.createElement("p");
  noResults.textContent = "Ei tuotteita tässä kategoriassa.";
  noResults.className = "hidden text-lg text-gray-500 py-4";
  productRow.after(noResults);

  const applyFilter = () => {
    const cards = productRow.querySelectorAll(".product-card");
    let visible = 0;

    cards.forEach((card) => {
      const show = !selected || card.dataset.productCategory === selected;
      card.style.display = show ? "" : "none";
      if (show) visible++;
    });

    noResults.classList.toggle("hidden", cards.length === 0 || visible > 0);
  };

  const updateButtons = () => {
    categoryButtons.forEach((btn) => {
      const active = btn.dataset.categoryId === selected;
      btn.classList.toggle("ring-2", active);
      btn.classList.toggle("ring-blue-600", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  };

  categoryButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.categoryId;
      // sama nappi uudelleen = suodatus pois
      selected = selected === id ? null : id;
      updateButtons();
      applyFilter();
    });
  });

  // tuotteet latautuvat vasta palvelimelta, joten suodatetaan myös silloin
  new MutationObserver(applyFilter).observe(productRow, {childList: true});
}