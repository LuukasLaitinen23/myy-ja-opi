import { Product } from "./types/product_types";
const apiUrl = "http://127.0.0.1:3000/api/"

const getProductById = async (id: number) => {
    try{
        const response = await fetch(`${apiUrl}products/${id}`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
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

// testausta että toimii
const product = await getProductById(1);
renderProductPage(product)

export{}
