const mapBtn = document.getElementById("product-map-btn");
const mapPopup = document.getElementById("map-popup");
const mapCloseBtn = document.getElementById("map-close-btn");
const mapContainer = document.getElementById("map-container");

// Lukee osoitteen sivulta, jonne tuotteen tiedot on jo kirjoitettu
const getAddress = () => {
  const street =
    document.getElementById("product-street-address")?.textContent.trim() ?? "";
  const postalCode =
    document.getElementById("product-postal-code")?.textContent.trim() ?? "";
  const city =
    document.getElementById("product-city")?.textContent.trim() ?? "";
  return `${street}, ${postalCode} ${city}, Finland`;
};

const openMap = () => {
  const address = encodeURIComponent(getAddress());
  mapContainer.innerHTML = `
    <iframe
      title="Tuotteen sijainti kartalla"
      class="w-full h-full border-0"
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps?q=${address}&z=15&output=embed">
    </iframe>`;
  mapPopup.classList.remove("hidden");
  mapPopup.classList.add("flex");
};

const closeMap = () => {
  mapPopup.classList.add("hidden");
  mapPopup.classList.remove("flex");
  mapContainer.innerHTML = "";
};

// varmistetaan, että elementit löytyvät (muilla sivuilla ei kaadu)
if (mapBtn && mapPopup && mapCloseBtn && mapContainer) {
  mapBtn.addEventListener("click", openMap);
  mapCloseBtn.addEventListener("click", closeMap);

  // sulkeutuu, kun klikataan tummaa taustaa
  mapPopup.addEventListener("click", (e) => {
    if (e.target === mapPopup) closeMap();
  });

  // sulkeutuu Esc-näppäimellä
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMap();
  });
}
