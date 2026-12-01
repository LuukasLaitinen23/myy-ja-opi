import { Favorite } from "./types/favorites_type";

const apiUrl = "http://127.0.0.1:3000/api/"

const getAllUserFavorites = async (user_id: Number) => {
    try{
        const response = await fetch(`${apiUrl}favorites/user/${user_id}`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
    }
}

const renderUserFavorites = (favesList: Favorite[]) => {
    if (favesList.length > 0) {
        const favoritesContainer = document.querySelector("#user-favorites-container")!;
        favoritesContainer.innerHTML = ""
        for (const fave of favesList) {
            const {title, image, price, product_id} = fave;
            console.log(title, image, price, product_id)
            const cardHtml = `<div id="card-${product_id}" class="flex flex-col bg-white shadow-md shadow-black-950 rounded-3xl p-3 gap-3 min-w-[200px]">
            <img id="card-${product_id}-img" src="${image}.png" class="w-full">
            <a id="card-${product_id}-title" class="font-bold text-lg" href="product/${product_id}">${title}</a>
            <p class="text-lg"><span id="card-${product_id}-price">${price}</span>€</p>
            </div>`
            favoritesContainer.innerHTML += cardHtml
        }
    }
}

// testausta
renderUserFavorites(await getAllUserFavorites(1));

export{}
