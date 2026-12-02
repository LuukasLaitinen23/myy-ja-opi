import { apiUrl } from "./variables";
import { User } from "./types/user_types";

const initLoginForm = () => {
    const form: HTMLFormElement = document.querySelector("#login-form")!;
    form.addEventListener("submit", function (evt) {
        evt.preventDefault();
        const formData = new FormData(form);
        console.log(formData)
    })
}

// TODO: actual log in
const logUserIn = () => {

}
// TODO: token across webpages

export {initLoginForm, logUserIn}
