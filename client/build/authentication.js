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
const registerUser = async () => {
    const usernameField = document.querySelector("#username");
    const passwordField = document.querySelector("#password");
    const emailField = document.querySelector("#email");
    const firstNameField = document.querySelector("#first-name");
    const lastNameField = document.querySelector("#last-name");
    if (!usernameField || !passwordField || !emailField || !firstNameField || !lastNameField) {
        console.log("fields are missing from document");
        return;
    }
    const newUserData = {
        username: usernameField.value,
        password: passwordField.value,
        email: emailField.value,
        first_name: firstNameField.value,
        last_name: lastNameField.value,
    };
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUserData),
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
        console.log(userData);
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
export { logUserIn, registerUser, checkToken };
