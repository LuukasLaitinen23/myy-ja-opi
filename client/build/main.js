import { checkToken, logUserIn } from './authentication';
import { getAllProductComments, postComment, renderProductComments, } from './comments';
import { getAllUserFavorites, postFavorite, renderUserFavorites, } from './favorites';
import { getAllProducts, getProductById, renderFrontpageProducts, renderProductPage, renderUsersProducts, searchProducts, } from './product';
import { calculateUserReviewAverages, getUserReceivedReviews, renderUserPageReviews, } from './reviews';
import { getUserById, renderProductSeller, renderUserProfile } from './user';
import { loadNav } from './nav';
const url = new URL(window.location.href);
const pathname = url.pathname.split('/').pop() || 'index.html';
const id = Number(url.search.split('=')[1]);
const userData = await checkToken();
// Etusivun renderöinti ja hakutoiminto
if (pathname == 'index.html' || pathname == '') {
    renderFrontpageProducts(await getAllProducts());
    const searchForm = document.querySelector('#search-form');
    const searchInput = document.querySelector('#item-search');
    let debounceTimer;
    const runSearch = async () => {
        const query = searchInput.value.trim();
        const products = query
            ? await searchProducts(query)
            : await getAllProducts();
        renderFrontpageProducts(products);
    };
    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(runSearch, 350);
    });
    searchForm.addEventListener('submit', (evt) => {
        evt.preventDefault();
        clearTimeout(debounceTimer);
        runSearch();
    });
}
if (pathname == 'product.html' && id) {
    const productData = await getProductById(id);
    renderProductPage(productData);
    renderProductSeller(await getUserById(productData.user_id));
    renderProductComments(await getAllProductComments(id));
    // liking products
    const faveBtn = document.querySelector('#like-btn');
    faveBtn?.addEventListener('click', async function () {
        const response = await postFavorite(id);
        console.log(response);
    });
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
if (pathname == 'login.html') {
    const form = document.querySelector('#login-form');
    form.addEventListener('submit', async function (evt) {
        evt.preventDefault();
        const user = await logUserIn();
        if (user) {
            localStorage.setItem('token', user.token);
            window.location.replace('index.html');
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
