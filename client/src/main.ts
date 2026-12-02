import { logUserIn } from "./authentication";
import { getAllProductComments, renderProductComments } from "./comments";
import { getAllUserFavorites, renderUserFavorites } from "./favorites";
import { getAllProducts, getProductById, renderFrontpageProducts, renderProductPage, renderUsersProducts } from "./product";
import { calculateUserReviewAverages, getUserReceivedReviews, renderUserPageReviews } from "./reviews";
import { getUserById, renderUserProfile } from "./user";

const url = new URL(window.location.href);
const pathname: string = url.pathname.split("/")[1];
const id = url.search.split("=")[1];

if (pathname == "index.html") {
    renderFrontpageProducts(await getAllProducts());
}

if (pathname == "product.html" && id) {
    renderProductPage(await getProductById(id));
    renderProductComments(await getAllProductComments(id));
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
        localStorage.setItem("token", user.token);
    })

}
