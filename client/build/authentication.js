import { apiUrl } from "./variables";
import { fetchData } from "./functions";
const logUserIn = async () => {
    const credentials = {
        username: document.querySelector("#username").value,
        password: document.querySelector("#password").value,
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
export { logUserIn, checkToken };
