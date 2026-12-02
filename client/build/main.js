import { getAllProductComments, renderProductComments } from "./comments.js";
import { getAllUserFavorites, renderUserFavorites } from "./favorites.js";
import { getAllProducts, getProductById, renderFrontpageProducts, renderProductPage, renderUsersProducts } from "./product.js";
import { calculateUserReviewAverages, getUserReceivedReviews, renderUserPageReviews } from "./reviews.js";
import { getUserById, renderUserProfile } from "./user.js";

const url = new URL(window.location.href);
const pathname = url.pathname.split("/").pop() || "index.html";
const id = url.searchParams.get("id");

if (pathname == "index.html") {
    renderFrontpageProducts(await getAllProducts());
}
if (pathname == "product.html" && id) {
    renderProductPage(await getProductById(id));
    renderProductComments(await getAllProductComments(id));
}
if (pathname == "user.html" && id) {
    renderUserProfile(await getUserById(id));
    renderUsersProducts(await getAllProducts(), id);
    renderUserFavorites(await getAllUserFavorites(id));
    renderUserPageReviews(await getUserReceivedReviews(id));
    calculateUserReviewAverages();
}

const dialog = document.getElementById("auth-dialog");
const dialogTitle = document.getElementById("auth-dialog-title");
const dialogText = document.getElementById("auth-dialog-text");
const closeButton = document.getElementById("auth-dialog-close");
const DEFAULT_TITLE = "Kirjaudu sisään";
const DEFAULT_TEXT = "Haluatko kirjautua sisään vai luoda uuden tunnuksen?";
// Vaihdan tähän myöhemmin oikea kirjautumistarkistus
function isLoggedIn() {
    return false;
}
if (dialog) {
    document.querySelectorAll("[data-auth-trigger]").forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            if (isLoggedIn())
                return;
            e.preventDefault();
            if (dialogTitle)
                dialogTitle.textContent = trigger.dataset.authTitle ?? DEFAULT_TITLE;
            if (dialogText)
                dialogText.textContent = trigger.dataset.authText ?? DEFAULT_TEXT;
            dialog.showModal();
        });
    });
    closeButton?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
        if (e.target === dialog)
            dialog.close();
    });
}
