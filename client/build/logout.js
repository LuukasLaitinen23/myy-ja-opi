const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
  // näytä nappi vain kirjautuneelle
  if (window.localStorage.getItem("token")) {
    logoutBtn.style.display = "";
  }

  logoutBtn.addEventListener("click", () => {
    window.localStorage.clear(); // poistaa tokenin ja tallennetut käyttäjätiedot
    window.location.href = "index.html";
  });
}