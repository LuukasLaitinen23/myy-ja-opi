const mapBtn = document.getElementById("product-map-btn");
const mapPopup = document.getElementById("map-popup");
const mapCloseBtn = document.getElementById("map-close-btn");

const openMap = () => {
  mapPopup.classList.remove("hidden");
  mapPopup.classList.add("flex");
};

const closeMap = () => {
  mapPopup.classList.add("hidden");
  mapPopup.classList.remove("flex");
};

// varmistetaan, että elementit löytyvät (muilla sivuilla ei kaadu)
if (mapBtn && mapPopup && mapCloseBtn) {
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