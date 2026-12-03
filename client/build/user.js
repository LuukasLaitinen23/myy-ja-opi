import { fetchData } from "./functions";
import { apiUrl, imgUrl } from "./variables";
const getUserById = async (id) => {
    return await fetchData(`${apiUrl}users/${id}`);
};
const registerUser = async (userForm) => {
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userForm),
    };
    return await fetchData(`${apiUrl}users`, options);
};
const renderUserProfile = (userData) => {
    // variables
    const { username, first_name, last_name, email, avatar } = userData;
    // user card
    document.querySelector("#user-name").textContent = username;
    document.querySelector("#user-first-name").textContent = first_name;
    document.querySelector("#user-last-name").textContent = last_name;
    document.querySelector("#user-email").textContent = email;
    // avatar
    document.querySelector("#user-avatar").src = `${imgUrl}${avatar}`;
};
const renderProductSeller = (userData) => {
    // variables
    const { user_id, username, avatar } = userData;
    // user card
    document.querySelector("#product-seller-name").textContent = `@${username}`;
    document.querySelector("#product-seller-name").href = `user.html?=${user_id}`;
    document.querySelector("#product-seller-avatar").src = `${imgUrl}${avatar}`;
};
export { getUserById, registerUser, renderProductSeller, renderUserProfile };
