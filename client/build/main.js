import { checkToken, logUserIn, registerUser } from './authentication';
import { getAllProductComments, postComment, renderProductComments, } from './comments';
import { checkIfFaved, deleteFavorite, getAllUserFavorites, postFavorite, renderIfFaved, renderUserFavorites, } from './favorites';
import { getAllProducts, getProductById, uploadProduct, updateProduct, renderFrontpageProducts, renderProductPage, renderUsersProducts, searchProducts, renderProductEditPage, productConditionPopup, productImagePreview, } from './product';
import { calculateUserReviewAverages, getUserReceivedReviews, openReviewDialog, renderUserPageReviews, } from './reviews';
import { avatarPreview, getUserById, renderProductSeller, renderUserProfile, updateUser } from './user';
import { loadNav } from './nav';
import { userFormValidation, watchRegistrationFields } from './register';
const url = new URL(window.location.href);
const pathname = url.pathname.split('/').pop() || 'index.html';
const id = Number(url.search.split('=')[1]);
const userData = await checkToken();
const user_id = userData?.user_id || null;
const user_level = userData?.user_level || null;
const token = window.localStorage.getItem("token");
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
// PRODUCT PAGE
if (pathname == 'product.html' && id) {
    const productData = await getProductById(id);
    renderProductPage(productData);
    renderProductSeller(await getUserById(productData.user_id));
    renderProductComments(await getAllProductComments(id));
    // liking products
    const faveBtn = document.querySelector('#like-btn');
    // render if product is faved
    const isFaved = await checkIfFaved(id, user_id);
    renderIfFaved(isFaved);
    // add eventlistener
    faveBtn.addEventListener('click', async function () {
        let isFaved = await checkIfFaved(id, user_id);
        if (isFaved) {
            // if is favorited, delete favorite
            await deleteFavorite(id);
        }
        else {
            // if not favorited, add favorite
            await postFavorite(id);
        }
        isFaved = await checkIfFaved(id, user_id);
        renderIfFaved(isFaved);
    });
    // rating
    const rateBtn = document.querySelector("#rate-seller-btn");
    // add eventlistener
    rateBtn.addEventListener('click', async function () {
        // opens review dialog which sends rating if submitted
        openReviewDialog();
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
    //button to editing product
    const editBtn = document.querySelector("#product-edit-btn");
    editBtn.addEventListener("click", function (evt) {
        if (user_id == productData.user_id || user_level == 1) {
            window.location.replace(`edit_product.html?=${id}`);
        }
        else {
            console.log("et voi muokata tätä tuotetta");
        }
    });
    // make available for logged in users
    if (token) {
        commentForm.classList.remove("hidden");
        faveBtn.classList.remove("hidden");
        rateBtn.classList.remove("hidden");
    }
    // which buttons are visible to user themselves
    if (user_id == productData.user_id || user_level == 1) {
        editBtn.classList.remove("hidden");
        if (user_id == productData.user_id) {
            rateBtn.classList.add("hidden");
        }
    }
}
// UPLOAD NEW PRODUCT
if (pathname == 'upload.html') {
    const form = document.querySelector('#product-form');
    if (token) {
        const statusElement = document.querySelector('#upload-status');
        const submitButton = form.querySelector('input[type="submit"], button[type="submit"]');
        // condition pop up
        productConditionPopup();
        productImagePreview();
        form.addEventListener('submit', async function (evt) {
            evt.preventDefault();
            if (submitButton)
                submitButton.disabled = true;
            statusElement.className =
                'rounded-xl p-4 text-center text-lg font-medium bg-blue-50 text-blue-700';
            statusElement.textContent = 'Julkaistaan ilmoitusta...';
            try {
                const formData = new FormData(form);
                const product = await uploadProduct(formData);
                statusElement.className =
                    'rounded-xl p-4 text-center text-lg font-medium bg-green-100 text-green-800';
                statusElement.textContent =
                    'Tuote julkaistu onnistuneesti! Siirrytään tuotesivulle...';
                if (product?.result?.product_id) {
                    setTimeout(() => {
                        window.location.replace(`product.html?=${product.result.product_id}`);
                    }, 2000);
                }
            }
            catch (error) {
                statusElement.className =
                    'rounded-xl p-4 text-center text-lg font-medium bg-red-100 text-red-800';
                statusElement.textContent =
                    error instanceof Error
                        ? error.message
                        : 'Tuotteen julkaiseminen epäonnistui. Yritä uudelleen.';
                if (submitButton)
                    submitButton.disabled = false;
            }
        });
    }
    else {
        form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Kirjaudu sisään myydäksesi tuotteita.</p>`;
    }
    form.classList.remove("hidden");
}
// EDIT PRODUCT
if (pathname == 'edit_product.html' && id) {
    const form = document.querySelector("#product-form");
    const productData = await getProductById(id);
    // only authorized users can access
    if (user_id == productData.user_id || user_level == 1) {
        renderProductEditPage(productData);
        const statusElement = document.querySelector('#upload-status');
        const submitButton = form.querySelector('input[type="submit"], button[type="submit"]');
        // condition pop up
        productConditionPopup();
        productImagePreview();
        // event listener
        form.addEventListener('submit', async function (evt) {
            evt.preventDefault();
            if (submitButton)
                submitButton.disabled = true;
            statusElement.className =
                'rounded-xl p-4 text-center text-lg font-medium bg-blue-50 text-blue-700';
            statusElement.textContent = 'Päivitetään tuotetta...';
            try {
                const formData = new FormData(form);
                formData.append("product_id", `${id}`);
                const product = await updateProduct(formData);
                statusElement.className =
                    'rounded-xl p-4 text-center text-lg font-medium bg-green-100 text-green-800';
                statusElement.textContent =
                    'Tuote päivitetty! Siirrytään tuotesivulle...';
                if (product?.product_id) {
                    setTimeout(() => {
                        window.location.replace(`product.html?=${product.product_id}`);
                    }, 2000);
                }
            }
            catch (error) {
                statusElement.className =
                    'rounded-xl p-4 text-center text-lg font-medium bg-red-100 text-red-800';
                statusElement.textContent =
                    error instanceof Error
                        ? error.message
                        : 'Tuotteen päivittäminen epäonnistui. Yritä uudelleen.';
                if (submitButton)
                    submitButton.disabled = false;
            }
        });
    }
    else {
        form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Sinulla ei ole oikeuksia muokata tätä tuotetta.</p>`;
    }
    form.classList.remove("hidden");
}
//USER
if (pathname == 'user.html' && id) {
    renderUserProfile(await getUserById(id));
    renderUsersProducts(await getAllProducts(), id);
    renderUserFavorites(await getAllUserFavorites(id));
    renderUserPageReviews(await getUserReceivedReviews(id));
    calculateUserReviewAverages();
    //button to editing user
    const editBtn = document.querySelector("#user-edit-btn");
    const logoutBtn = document.querySelector("#logout-btn");
    if (user_id == id || user_level == 1) {
        editBtn.classList.remove("hidden");
        if (user_id == id) {
            logoutBtn.classList.remove("hidden");
        }
    }
    editBtn.addEventListener("click", function (evt) {
        if (user_id == id || user_level == 1) {
            window.location.replace(`edit_user.html?=${id}`);
        }
        else {
            console.log("et voi muokata tätä käyttäjää");
        }
    });
}
// EDIT USER
if (pathname == 'edit_user.html' && id) {
    const form = document.querySelector("#register-form");
    // prevent unauthorized access
    if (user_id == id || user_level == 1) {
        form.classList.remove("hidden");
        watchRegistrationFields();
        const statusElement = document.querySelector('#upload-status');
        const submitButton = form.querySelector('input[type="submit"], button[type="submit"]');
        avatarPreview();
        // event listener
        form.addEventListener('submit', async function (evt) {
            evt.preventDefault();
            const isValid = userFormValidation();
            if (isValid) {
                if (submitButton)
                    submitButton.disabled = true;
                statusElement.className =
                    'rounded-xl p-4 text-center text-lg font-medium bg-blue-50 text-blue-700';
                statusElement.textContent = 'Päivitetään käyttäjätietoja...';
                try {
                    const formData = new FormData(form);
                    // poistetaan tyhjät kentät (esim. valitsematon uusi kuva)
                    for (const [key, value] of [...formData.entries()]) {
                        if (value === '' || (value instanceof File && value.size === 0)) {
                            formData.delete(key);
                        }
                    }
                    formData.append("user_id", `${id}`);
                    const user = await updateUser(formData);
                    statusElement.className =
                        'rounded-xl p-4 text-center text-lg font-medium bg-green-100 text-green-800';
                    statusElement.textContent =
                        'Käyttäjätiedot päivitetty! Siirrytään käyttäjäsivulle...';
                    console.log(user);
                    if (user?.user_id) {
                        setTimeout(() => {
                            window.location.replace(`user.html?=${user.user_id}`);
                        }, 2000);
                    }
                }
                catch (error) {
                    console.log(error);
                    statusElement.className =
                        'rounded-xl p-4 text-center text-lg font-medium bg-red-100 text-red-800';
                    statusElement.textContent =
                        error instanceof Error
                            ? error.message
                            : 'Käyttäjätietojen päivittäminen epäonnistui. Yritä uudelleen.';
                    if (submitButton)
                        submitButton.disabled = false;
                }
            }
        });
    }
    else {
        form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Sinulla ei ole oikeuksia muokata tämän käyttäjän tietoja.</p>`;
    }
}
// LOGIN
if (pathname == 'login.html') {
    // elements
    const form = document.querySelector('#login-form');
    const submitButton = form.querySelector('input[type="submit"], button[type="submit"]');
    const statusElement = document.querySelector('#status');
    // event listener
    form.addEventListener('submit', async function (evt) {
        evt.preventDefault();
        if (submitButton)
            submitButton.disabled = true;
        statusElement.className =
            'rounded-xl p-4 text-center text-lg font-medium bg-blue-50 text-blue-700';
        statusElement.textContent = 'Kirjaudutaan sisään...';
        try {
            const user = await logUserIn();
            if (user) {
                localStorage.setItem('token', user.token);
                window.location.replace('index.html');
            }
        }
        catch (error) {
            statusElement.className =
                'rounded-xl p-4 text-center text-lg font-medium bg-red-100 text-red-800';
            statusElement.textContent = 'Väärä käyttäjänimi tai salasana.';
            if (submitButton)
                submitButton.disabled = false;
        }
    });
    if (token) {
        form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Olet jo kirjautunut sisään!</p>`;
    }
    form.classList.remove("hidden");
}
if (pathname == 'register.html') {
    const form = document.querySelector("#register-form");
    watchRegistrationFields();
    avatarPreview();
    form.addEventListener('submit', async function (evt) {
        evt.preventDefault();
        // validate
        const isValid = userFormValidation();
        if (isValid) {
            // make a formdata object
            const userForm = new FormData(form);
            console.log(userForm);
            // post register
            const user = await registerUser(userForm);
            // if successful, log user in
            if (user) {
                const login = await logUserIn();
                if (login) {
                    localStorage.setItem('token', login.token);
                    // return to index
                    window.location.replace('index.html');
                }
            }
        }
        if (token) {
            form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Olet jo kirjautunut sisään!</p>`;
        }
        form.classList.remove('hidden');
    });
    if (token) {
        form.innerHTML = `<h1 class="text-2xl font-bold">Virhe</h1><p>Olet jo kirjautunut sisään!</p>`;
    }
    form.classList.remove("hidden");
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
