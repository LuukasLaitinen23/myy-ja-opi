import { User } from "./types/user_types";
const apiUrl = "http://127.0.0.1:3000/api/"

const getUserById = async (id: number) => {
    try{
        const response = await fetch(`${apiUrl}users/${id}`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
    }
}

const renderUserProfile = (userData: User) => {
    // variables
    const {username, first_name, last_name, avatar} = userData

    // user card
    document.querySelector("#user-name")!.innerText = username;
    document.querySelector("#user-first-name")!.innerText = first_name;
    document.querySelector("#user-last-name")!.innerText = last_name;

    // avatar?
    if (avatar) {
    document.querySelector("#user-avatar")!.src = avatar;
    }
}

const renderProductSeller = (userData: User) => {
    // variables
    const {user_id, username, avatar} = userData
    // user card
    document.querySelector("#product-seller-name")!.innerText = `@${username}`;
    document.querySelector("#product-seller-name")!.href = `users/${user_id}`;
    document.querySelector("#product-seller-avatar")!.src = `${avatar}`;
}

const user = await getUserById(1)
renderProductSeller(user)

export {}
