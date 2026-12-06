const backBtn = document.getElementById("back-btn");

if (backBtn) {
  backBtn.addEventListener("click", () => {
    // onko edellinen sivu tältä samalta sivustolta?
    const cameFromSite =
      document.referrer &&
      new URL(document.referrer).origin === window.location.origin;

    if (cameFromSite) {
      history.back(); // takaisin sille sivulle, jolta tultiin
    } else {
      window.location.href = "index.html"; // muuten etusivulle
    }
  });
}
