import { apiUrl } from "./variables";
import { User, LoginUser, NewUser, UserForm } from "./types/user_types";
import { fetchData } from "./functions";

const logUserIn = async (): Promise<LoginUser | void> => {
    const usernameField: HTMLFormElement = document.querySelector("#username")!;
    const passwordField: HTMLFormElement = document.querySelector("#password")!;

    if (!usernameField || !passwordField) {
        console.log("fields are missing from document")
        return
    }

    const credentials = {
        username: usernameField.value,
        password: passwordField.value,
    }

    const options: RequestInit = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials),
    }
    return await fetchData(`${apiUrl}auth/login`, options)
}

const registerUser = async(userForm: UserForm): Promise<NewUser | void> => {

    const options: RequestInit = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userForm),
    }

    return await fetchData(`${apiUrl}users`, options)
}

const checkToken = async (): Promise<User | void> => {
    const token = window.localStorage.getItem("token");

    if (!token) {
        console.log("Not logged in")
        return
    }

    try {
        const userData = await getMe(token);
        return userData
    } catch (err) {
        console.log((err as Error).message)
        return
    }

}
const getMe = async (token: string): Promise<User> => {

    const options: RequestInit = {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token,
        },
    }

    return await fetchData(`${apiUrl}auth/me`, options)

}

export {logUserIn, registerUser, checkToken, getMe}
