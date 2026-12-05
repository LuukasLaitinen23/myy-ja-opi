import { checkToken, logUserIn } from "./authentication";
import { getAllProductComments, renderProductComments } from "./comments";
import { getAllUserFavorites, postFavorite, renderUserFavorites } from "./favorites";
import { getAllProducts, getProductById, uploadProduct, renderFrontpageProducts, renderProductPage, renderUsersProducts } from "./product";
import { calculateUserReviewAverages, getUserReceivedReviews, renderUserPageReviews } from "./reviews";
import { getUserById, renderUserProfile } from "./user";

const url = new URL(window.location.href);
const pathname: string = url.pathname.split("/").pop() || "index.html";
const id: number = Number(url.search.split("=")[1]);

const userData = await checkToken();

if (pathname == "index.html") {
    renderFrontpageProducts(await getAllProducts());
}

if (pathname == "product.html" && id) {
    renderProductPage(await getProductById(id));
    renderProductComments(await getAllProductComments(id));

    const faveBtn = document.querySelector("#like-btn");
    faveBtn?.addEventListener("click", async function() {
        const response = await postFavorite(id)
        console.log(response);
    })
}

if (pathname == "user.html" && id) {
    renderUserProfile(await getUserById(id));
    renderUsersProducts(await getAllProducts(), id)
    renderUserFavorites(await getAllUserFavorites(id));
    renderUserPageReviews(await getUserReceivedReviews(id));
    calculateUserReviewAverages();
}

if (pathname == "login.html") {

    const form: HTMLFormElement = document.querySelector("#login-form")!;
    form.addEventListener("submit", async function (evt) {
        evt.preventDefault();
        const user = await logUserIn();
        if (user) {
            localStorage.setItem("token", user.token);
            window.location.replace("index.html");
        }
    })

}

if (pathname == "upload.html") {

    const form: HTMLFormElement = document.querySelector("#product-form")!;

    form.addEventListener("submit", async function (evt) {
        evt.preventDefault();
        const formData = new FormData(form);
        const product = await uploadProduct(formData);
        /*
        if (product) {
            window.location.replace(`product.html?=${product.result.product_id}`);
        }*/
    })

}

const dialog = document.getElementById("auth-dialog") as HTMLDialogElement | null;
const dialogTitle = document.getElementById("auth-dialog-title");
const dialogText = document.getElementById("auth-dialog-text");
const closeButton = document.getElementById("auth-dialog-close");

const DEFAULT_TITLE = "Kirjaudu sisään";
const DEFAULT_TEXT = "Haluatko kirjautua sisään vai luoda uuden tunnuksen?";

const isLoggedIn = () => {
    if (userData) {
        return true
    } else {
        return false
    }
}

if (dialog) {
    document.querySelectorAll<HTMLElement>("[data-auth-trigger]").forEach((trigger) => {
        trigger.addEventListener("click", (e) => {
            if (isLoggedIn()) return;
            e.preventDefault();

            if (dialogTitle) dialogTitle.textContent = trigger.dataset.authTitle ?? DEFAULT_TITLE;
            if (dialogText) dialogText.textContent = trigger.dataset.authText ?? DEFAULT_TEXT;

            dialog.showModal();
        });
    });

    closeButton?.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (e) => {
        if (e.target === dialog) dialog.close();
    })};
