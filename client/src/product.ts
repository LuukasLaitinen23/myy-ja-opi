import { Product } from "./types/product_types";
const apiUrl = "http://127.0.0.1:3000/api/"

const getAllProducts = async () => {
    try{
        const response = await fetch(`${apiUrl}products`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
    }
}

const getProductById = async (product_id: number) => {
    try{
        const response = await fetch(`${apiUrl}products/${product_id}`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
    }
}

const renderFrontpageProducts = (productsList: Product[]) => {
    const target = document.querySelector("#product-row")!;
    for (const product of productsList) {
        const {product_id, title, price, image} = product;
        let cardHtml = `
        <div class="product-card group" id="product-${product_id}-card">
          <button id="product-${product_id}-heart"
          class="absolute hidden
          rounded-full
          bg-white
          text-stone-400
          w-10
          h-10
          top-4
          left-4
          shadow-md
          shadow-black/30
          group-hover:block
          hover:text-red-400
          active:text-red-600">
          <i class="fa-solid fa-heart"></i>
          </button>
          <img src="../images/${image}.png" alt="" aria-hidden="true" class="product-img">
          <a class="product-name" href="products/${product_id}">${title}</a>
          <span class="text-xl">${price}€</span>
        </div>

        `
        target.innerHTML += cardHtml;
    }
}

const renderProductPage = (productData: Product) => {
    // define variables
    const {product_id, title, condition, price, is_sold, image, street_address, city, postal_code, category_id, category_name, seller} = productData;
    const description = productData.description || ""
    const creationDate = new Date(productData.created_at)

    // render info to page
    document.querySelector("#product-title")!.innerText = title;
    document.querySelector("#product-img")!.src = image;

    // sold or not
    if (is_sold) {
        document.querySelector("#product-sold-status")!.innerText = "Myyty";
    } else {
        document.querySelector("#product-sold-status")!.innerText = "Myydään";
    }

    document.querySelector("#product-price")!.innerText = price;

    document.querySelector("#product-description")!.innerText = description;

    //condition
    const conditionDisplay: HTMLElement = document.querySelector("#product-condition")!
    switch (condition) {
        case 1:
            conditionDisplay.innerText = "Uusi";
            break
        case 2:
            conditionDisplay.innerText = "Erinnomainen";
            break
        case 3:
            conditionDisplay.innerText = "Hyvä";
            break
        case 4:
            conditionDisplay.innerText = "Kohtalainen";
            break
        case 5:
            conditionDisplay.innerText = "Huono";
            break
        default:
            break
    }
    // categories
    document.querySelector("#product-category")!.innerText = category_name;
    document.querySelector("#product-category")!.href = `categories/${category_id}`;
    //address
    document.querySelector("#product-street-address")!.innerText = street_address;
    document.querySelector("#product-city")!.innerText = city;
    document.querySelector("#product-postal-code")!.innerText = postal_code;

    document.querySelector("#product-creation-date")!.innerText = creationDate.toLocaleDateString();
    // seller url
    document.querySelector("#product-seller-name")!.innerText = `@${seller}`;
    document.querySelector("#product-seller-name")!.href = `users/${seller}`;
}

const renderUsersProducts = (products: Product[], user_id: number) => {
    if (products.length > 0) {
        const sellingContainer = document.querySelector("#user-selling-container")!;
        sellingContainer.innerHTML = ""
        // filter to only this user
        const usersProducts = products.filter((product) => product.user_id == user_id)
        for (const product of usersProducts) {
            const {product_id, image, title, price} = product;
            const cardHtml = `<div id="card-${product_id}" class="flex flex-col bg-white shadow-md shadow-black-950 rounded-3xl p-3 gap-3 min-w-[200px]">
            <img id="card-${product_id}-img" src="${image}.png" class="w-full">
            <a id="card-${product_id}-title" class="font-bold text-lg" href="product/${product_id}">${title}</a>
            <p class="text-lg">${price}€</p>
            </div>`
            sellingContainer.innerHTML += cardHtml;
        }
    }
}

renderUsersProducts(await getAllProducts(), 2);

export{}
