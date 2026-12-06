import { fetchData } from "./functions";
import { Favorite, SendFave } from "./types/favorites_type";
import { apiUrl, imgUrl } from "./variables";

const getAllUserFavorites = async (user_id: number): Promise<Favorite[]> => {
    return await fetchData(`${apiUrl}favorites/user/${user_id}`);
}

const postFavorite = async (product_id: number): Promise<void> => {

    const token = window.localStorage.getItem("token");

    const favoriteObject: SendFave = {
        product_id: product_id
    }

    const options: RequestInit = {
        method: "POST",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(favoriteObject),
    }

    return await fetchData(`${apiUrl}favorites`, options)
}

const deleteFavorite = async (product_id: number): Promise<void> => {
    const token = window.localStorage.getItem("token");

    const favoriteObject: SendFave = {
        product_id: product_id
    }

    const options: RequestInit = {
        method: "DELETE",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(favoriteObject),
    }

    return await fetchData(`${apiUrl}favorites/${product_id}`, options)

}

const checkIfFaved = async (product_id: number, user_id: number) => {
    // check if already faved
    const allFaves = await getAllUserFavorites(user_id);
    const isFaved = allFaves.filter((product) => product.product_id == product_id);

    // return true if faved, return false if not
    if (isFaved.length > 0) {
      return true
    } else {
      return false
    }
}

const renderIfFaved = (isFaved: boolean) => {
    const faveBtn = document.querySelector('#like-btn')!;

    if (isFaved) {
        faveBtn.classList.remove("bg-red-100", "text-red-400")
        faveBtn.classList.add("bg-red-600", "text-white")
    } else {
        faveBtn.classList.remove("bg-red-600", "text-white")
        faveBtn.classList.add("bg-red-100", "text-red-400")
    }
}

const renderUserFavorites = (favesList: Favorite[]) => {
    if (favesList.length > 0) {
        const favoritesContainer = document.querySelector("#user-favorites-container")!;
        favoritesContainer.innerHTML = ""
        for (const fave of favesList) {

            const {title, image, price, product_id} = fave;

            const cardHtml = `<div id="card-${product_id}" class="flex flex-col justify-between basis-[200px] shrink-[0] grow-[0] bg-white shadow-md shadow-black-950 rounded-3xl p-3 gap-3 w-[200px]">
            <a id="card-${product_id}-title" class="font-bold text-lg text-black" href="product.html?=${product_id}">
            <img id="card-${product_id}-img" src="${imgUrl}${image}"  alt="" aria-hidden="true" class="w-[100%] h-auto aspect-square rounded-2xl object-contain">
            ${title}
            </a>
            <p class="text-lg text-blue-600"><span id="card-${product_id}-price">${price}</span>€</p>
            </div>`

            favoritesContainer.innerHTML += cardHtml
        }
    }
}

export{getAllUserFavorites, postFavorite, deleteFavorite, checkIfFaved, renderIfFaved, renderUserFavorites}
