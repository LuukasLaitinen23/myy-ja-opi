import { fetchData } from "./functions";
import { Favorite } from "./types/favorites_type";
import { apiUrl, imgUrl } from "./variables";

const getAllUserFavorites = async (user_id: number): Promise<Favorite[]> => {
    return await fetchData(`${apiUrl}favorites/user/${user_id}`);
}

const renderUserFavorites = (favesList: Favorite[]) => {
    if (favesList.length > 0) {
        const favoritesContainer = document.querySelector("#user-favorites-container")!;
        favoritesContainer.innerHTML = ""
        for (const fave of favesList) {
            const {title, image, price, product_id} = fave;
            console.log(title, image, price, product_id)
            const cardHtml = `<div id="card-${product_id}" class="flex flex-col bg-white shadow-md shadow-black-950 rounded-3xl p-3 gap-3 w-[200px]">
            <a id="card-${product_id}-title" class="font-bold text-lg text-black" href="product.html?=${product_id}">
            <img id="card-${product_id}-img" src="${imgUrl}${image}" class="w-[100%] h-auto aspect-square rounded-2xl object-contain">
            ${title}
            </a>
            <p class="text-lg text-blue-600"><span id="card-${product_id}-price">${price}</span>€</p>
            </div>`
            favoritesContainer.innerHTML += cardHtml
        }
    }
}

export{getAllUserFavorites, renderUserFavorites}
