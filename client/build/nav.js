const pathname = window.location.pathname.split("/").pop() || "index.html";
const items = document.querySelectorAll("#bottom-nav .nav-item");

const pageToNav = {
  "index.html": "home",
  "add.html": "add",
  "user.html": "profile",
};

const activeName = pageToNav[pathname] ?? null;

items.forEach((el) => {
  const isActive = el.dataset.nav === activeName;
  el.classList.toggle("text-blue-600", isActive);
  el.classList.toggle("text-gray-500", !isActive);
});