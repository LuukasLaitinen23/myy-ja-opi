import { apiUrl } from "./variables";
import { fetchData } from "./functions";
// TODO: actual log in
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
// TODO: token across webpages
export { logUserIn };
