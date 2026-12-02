import { fetchData } from "./functions.js";
import { apiUrl } from "./variables.js";
const getUserById = async (id) => {
    return await fetchData(`${apiUrl}users/${id}`);
};
const renderUserProfile = (userData) => {
    // variables
    const { username, first_name, last_name, avatar } = userData;
    // user card
    document.querySelector("#user-name").textContent = username;
    document.querySelector("#user-first-name").textContent = first_name;
    document.querySelector("#user-last-name").textContent = last_name;
    // avatar?
    if (avatar) {
        document.querySelector("#user-avatar").src = avatar;
    }
};
const renderProductSeller = (userData) => {
    // variables
    const { user_id, username, avatar } = userData;
    // user card
    document.querySelector("#product-seller-name").textContent = `@${username}`;
    document.querySelector("#product-seller-name").href = `user.html?=${user_id}`;
    document.querySelector("#product-seller-avatar").src = `${avatar}`;
};
export { getUserById, renderProductSeller, renderUserProfile };
