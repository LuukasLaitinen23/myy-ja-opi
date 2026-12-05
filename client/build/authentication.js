import { apiUrl } from "./variables";
import { fetchData } from "./functions";
const logUserIn = async () => {
    const usernameField = document.querySelector("#username");
    const passwordField = document.querySelector("#password");
    if (!usernameField || !passwordField) {
        console.log("fields are missing from document");
        return;
    }
    const credentials = {
        username: usernameField.value,
        password: passwordField.value,
    };
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials),
    };
    return await fetchData(`${apiUrl}auth/login`, options);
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
const checkToken = async () => {
    const token = window.localStorage.getItem("token");
    if (!token) {
        console.log("Not logged in");
        return;
    }
    try {
        const userData = await getMe(token);
        return userData;
    }
    catch (err) {
        console.log(err.message);
        return;
    }
};
const getMe = async (token) => {
    const options = {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token,
        },
    };
    return await fetchData(`${apiUrl}auth/me`, options);
};
export { logUserIn, registerUser, checkToken, getMe };
