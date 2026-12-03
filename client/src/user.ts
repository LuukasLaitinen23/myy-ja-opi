import { fetchData } from "./functions";
import { User } from "./types/user_types";
import { apiUrl } from "./variables";

const getUserById = async (id: number) => {
    return await fetchData(`${apiUrl}users/${id}`);
}

const renderUserProfile = (userData: User) => {
    // variables
    const {username, first_name, last_name, email, avatar} = userData

    // user card
    document.querySelector("#user-name")!.textContent = username;
    document.querySelector("#user-first-name")!.textContent = first_name;
    document.querySelector("#user-last-name")!.textContent = last_name;
    document.querySelector("#user-email")!.textContent = email;

    // avatar?
    if (avatar) {
    document.querySelector("#user-avatar")!.src = avatar;
    }
}

const renderProductSeller = (userData: User) => {
    // variables
    const {user_id, username, avatar} = userData
    // user card
    document.querySelector("#product-seller-name")!.textContent = `@${username}`;
    document.querySelector("#product-seller-name")!.href = `user.html?=${user_id}`;
    document.querySelector("#product-seller-avatar")!.src = `${avatar}`;
}

const renderNav = (userData: User) => {

}

export {getUserById, renderProductSeller, renderUserProfile, renderNav}
