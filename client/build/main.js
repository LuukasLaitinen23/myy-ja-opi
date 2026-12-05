import { checkToken, logUserIn } from './authentication';
import { getAllProductComments, postComment, renderProductComments } from './comments';
import { getAllUserFavorites, postFavorite, renderUserFavorites, } from './favorites';
import { getAllProducts, getProductById, uploadProduct, renderFrontpageProducts, renderProductPage, renderUsersProducts, } from './product';
import { calculateUserReviewAverages, getUserReceivedReviews, renderUserPageReviews, } from './reviews';
import { getUserById, renderProductSeller, renderUserProfile } from './user';
import { loadNav } from './nav';
const url = new URL(window.location.href);
const pathname = url.pathname.split('/').pop() || 'index.html';
const id = Number(url.search.split('=')[1]);
const userData = await checkToken();
if (pathname == 'index.html') {
    renderFrontpageProducts(await getAllProducts());
}
if (pathname == 'product.html' && id) {
    const productData = await getProductById(id);
    renderProductPage(productData);
    renderProductSeller(await getUserById(productData.user_id));
    renderProductComments(await getAllProductComments(id));
    // liking products
    const faveBtn = document.querySelector('#like-btn');
    const forwardLike = async () => {
        const response = await postFavorite(id);
        if (response.error) {
            alert(response.error.message);
        }
        else {
            faveBtn.classList.add("bg-red-600", "text-white");
        }
    };
    faveBtn.addEventListener('click', forwardLike);
    const allLikes = await getAllUserFavorites(userData.user_id);
    const isLiked = allLikes.filter((product) => product.product_id == id);
    if (isLiked.length > 0) {
        faveBtn.classList.add("bg-red-600", "text-white");
        // delete ability to like
        faveBtn.removeEventListener("click", forwardLike);
    }
    // commenting
    const commentForm = document.querySelector('#product-comment-form');
    commentForm.addEventListener('submit', async function (evt) {
        evt.preventDefault();
        const comment = await postComment();
        if (comment) {
            location.reload();
        }
    });
}
if (pathname == 'user.html' && id) {
    renderUserProfile(await getUserById(id));
    renderUsersProducts(await getAllProducts(), id);
    renderUserFavorites(await getAllUserFavorites(id));
    renderUserPageReviews(await getUserReceivedReviews(id));
    calculateUserReviewAverages();
}
if (pathname == "login.html") {
    const form = document.querySelector("#login-form");
    form.addEventListener("submit", async function (evt) {
        evt.preventDefault();
        const user = await logUserIn();
        if (user) {
            localStorage.setItem("token", user.token);
            window.location.replace("index.html");
        }
    });
}
if (pathname == "upload.html") {
    const form = document.querySelector("#product-form");
    form.addEventListener("submit", async function (evt) {
        evt.preventDefault();
        const formData = new FormData(form);
        const product = await uploadProduct(formData);
        if (product) {
            window.location.replace(`product.html?=${product.result.product_id}`);
        }
    });
}
loadNav(userData);
const dialog = document.getElementById('auth-dialog');
const dialogTitle = document.getElementById('auth-dialog-title');
const dialogText = document.getElementById('auth-dialog-text');
const closeButton = document.getElementById('auth-dialog-close');
const DEFAULT_TITLE = 'Kirjaudu sisään';
const DEFAULT_TEXT = 'Haluatko kirjautua sisään vai luoda uuden tunnuksen?';
const isLoggedIn = () => {
    if (userData) {
        return true;
    }
    else {
        return false;
    }
};
if (dialog) {
    document
        .querySelectorAll('[data-auth-trigger]')
        .forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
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
    closeButton?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog)
            dialog.close();
    });
}
