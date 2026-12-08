import { fetchData, getUploadError } from './functions';
import { apiUrl, imgUrl } from './variables';
// requests to API
const getAllProducts = async () => {
    return await fetchData(`${apiUrl}products`);
};
const getProductById = async (product_id) => {
    return await fetchData(`${apiUrl}products/${product_id}`);
};
const uploadProduct = async (form) => {
    const token = window.localStorage.getItem('token');
    if (!token) {
        throw new Error('Kirjaudu sisään lisätäksesi tuotteen.');
    }
    const options = {
        method: 'POST',
        headers: {
            Authorization: 'Bearer ' + token,
        },
        body: form,
    };
    const response = await fetch(`${apiUrl}products`, options);
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        const backendMessage = data.error?.message || data.message || '';
        console.error('Upload failed:', response.status, backendMessage);
        throw new Error(getUploadError(response.status, backendMessage));
    }
    return data;
};
const updateProduct = async (form) => {
    const token = window.localStorage.getItem('token');
    if (!token) {
        throw new Error('Sinulla ei ole oikeuksia muokata tuotetta.');
    }
    const id = form.get('product_id');
    form.delete('product_id');
    const options = {
        method: 'PUT',
        headers: {
            Authorization: 'Bearer ' + token,
        },
        body: form,
    };
    return await fetchData(`${apiUrl}products/${id}`, options);
};
const productConditionPopup = () => {
    const conditionDialog = document.getElementById('condition-dialog');
    const conditionLabel = document.getElementById('condition-label');
    document
        .getElementById('condition-open')
        .addEventListener('click', () => conditionDialog.showModal());
    document
        .getElementById('condition-done')
        .addEventListener('click', () => conditionDialog.close());
    conditionDialog.addEventListener('change', (e) => {
        conditionLabel.textContent = e.target.dataset.label;
        conditionLabel.classList.remove('text-gray-500', 'dark:text-gray-400');
    });
};
const productImagePreview = () => {
    document.getElementById('image').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            document.getElementById('product-big-img').src =
                URL.createObjectURL(file);
            document.getElementById('image-name').textContent = file.name;
        }
    });
};
// render on pages
const renderFrontpageProducts = (productsList) => {
    const target = document.querySelector('#product-row');
    target.innerHTML = '';
    // Jos tuotteita ei löydy, näytetään viesti
    if (!productsList || productsList.length === 0) {
        target.innerHTML =
            '<p class=" text-gray-500"> Haulla ei löytynyt myytäviä tuotteita</p>';
        return;
    }
    for (const product of productsList) {
        const { product_id, title, price, image, city, category_id } = product;
        let cardHtml = `
        <a class="flex flex-col justify-around bg-white shadow-md shadow-black-950 rounded-3xl p-3 gap-3 min-w-[200px] text-xl font-bold text-black product-card group dark:bg-gray-800 dark:shadow-black/60 dark:text-white
" id="product-${product_id}-card" data-product-category="${category_id}" href="product.html?=${product_id}">
          <img src="${imgUrl}${image}" alt="" aria-hidden="true" class="w-[100%] h-auto aspect-square rounded-2xl object-contain">
          <p class="break-all sm:break-auto">${title}</p>
          <div>
            <p class="text-sm text-gray-600 dark:text-gray-400
              ">${city}</p>
            <p class="text-xl text-green-600 dark:text-green-400
              ">${price}€</p>
          </div>
        </a>

        `;
        target.innerHTML += cardHtml;
    }
};
// search products by query (Etsi tuotteita input kenttä)
const searchProducts = async (query) => {
    return await fetchData(`${apiUrl}products?search=${encodeURIComponent(query)}`);
};
const renderProductPage = (productData) => {
    // define variables
    const { product_id, title, condition, price, is_sold, image, street_address, city, postal_code, category_id, category_name, seller, user_id, } = productData;
    const description = productData.description || '';
    const creationDate = new Date(productData.created_at);
    // render info to page
    document.querySelector('#product-title').textContent = title;
    document.querySelector('#product-img').src = `${imgUrl}${image}`;
    const isSoldText = document.querySelector('#product-sold-status');
    // sold or not
    if (is_sold) {
        isSoldText.textContent = 'Myyty';
        isSoldText.classList.add('text-red-600');
    }
    else {
        document.querySelector('#product-sold-status').textContent = 'Myydään';
    }
    document.querySelector('#product-price').textContent = `${price}`;
    document.querySelector('#product-description').textContent = description;
    //condition
    const conditionDisplay = document.querySelector('#product-condition');
    switch (condition) {
        case 1:
            conditionDisplay.textContent = 'Uusi';
            break;
        case 2:
            conditionDisplay.textContent = 'Erinomainen';
            break;
        case 3:
            conditionDisplay.textContent = 'Hyvä';
            break;
        case 4:
            conditionDisplay.textContent = 'Kohtalainen';
            break;
        case 5:
            conditionDisplay.textContent = 'Huono';
            break;
        default:
            break;
    }
    // categories
    document.querySelector('#product-category').textContent = category_name;
    //address
    document.querySelector('#product-street-address').textContent =
        street_address;
    document.querySelector('#product-city').textContent = city;
    document.querySelector('#product-postal-code').textContent = postal_code;
    document.querySelector('#product-creation-date').textContent =
        creationDate.toLocaleDateString();
    // seller url
    document.querySelector('#product-seller-name').textContent = `@${seller}`;
    document.querySelector('#product-seller-name').href =
        `user.html?=${user_id}`;
    document.querySelector('#seller_id').value = user_id;
};
const renderProductEditPage = (productData) => {
    // --- täytetään lomake tuotteen nykyisillä tiedoilla ---
    const form = document.querySelector("#product-form");
    const setValue = (name, value) => {
        const field = form.elements[name];
        if (field && value !== null && value !== undefined) {
            field.value = value;
        }
    };
    setValue('title', productData.title);
    setValue('price', productData.price);
    setValue('description', productData.description ?? '');
    setValue('category_id', productData.category_id);
    setValue('street_address', productData.street_address);
    setValue('postal_code', productData.postal_code);
    setValue('city', productData.city);
    // radiovalinnat
    form.elements.is_sold.value = String(Number(productData.is_sold));
    form.elements.condition.value = String(productData.condition);
    // kunnon teksti napissa
    const checkedCondition = form.querySelector('input[name="condition"]:checked');
    const conditionLabel = document.querySelector('#condition-label');
    if (checkedCondition && conditionLabel) {
        conditionLabel.textContent = checkedCondition.dataset.label;
        conditionLabel.classList.remove('text-gray-500');
    }
    // otsikko ja nykyinen kuva
    const titleName = document.querySelector('#product-title-name');
    if (titleName)
        titleName.textContent = productData.title;
    const bigImg = document.querySelector('#product-big-img');
    if (bigImg && productData.image) {
        bigImg.src = `${imgUrl}${productData.image}`;
        bigImg.classList.remove('opacity-40', 'p-16');
    }
    const imageName = document.querySelector('#image-name');
    if (imageName)
        imageName.textContent = 'Nykyinen kuva (valitse uusi vaihtaaksesi)';
};
const renderUsersProducts = (products, user_id) => {
    if (products.length > 0) {
        const sellingContainer = document.querySelector('#user-selling-container');
        sellingContainer.innerHTML = '';
        // filter to only this user
        const usersProducts = products.filter((product) => product.user_id == user_id);
        for (const product of usersProducts) {
            const { product_id, image, title, price } = product;
            const cardHtml = `<div id="card-${product_id}" class="flex flex-col justify-between basis-[200px] shrink-[0] grow-[0] bg-white text-black shadow-md shadow-black-950 rounded-3xl p-3 gap-3">
            <a id="card-${product_id}-title" class="font-bold text-lg text-black" href="product.html?=${product_id}">
            <img id="card-${product_id}-img" src="${imgUrl}${image}" alt="" aria-hidden="true" class="w-[100%] h-auto aspect-square rounded-2xl object-contain">
            ${title}
            </a>
            <p class="text-lg text-blue-600">${price}€</p>
            </div>`;
            sellingContainer.innerHTML += cardHtml;
        }
    }
};
export { getAllProducts, getProductById, uploadProduct, updateProduct, productConditionPopup, productImagePreview, renderFrontpageProducts, renderUsersProducts, renderProductPage, renderProductEditPage, searchProducts, };
