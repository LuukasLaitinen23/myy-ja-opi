type User = {
    user_id: number,
    first_name: string,
    last_name: string,
    username: string,
    email: string,
    user_level: number,
    avatar: string,
    created_at: Date,
}

interface LoginUser {
    message: string;
    token: string;
    data: User;
}

interface NewUser {
    message: string
    user_id: number,
}

interface UserForm {
    "first-name": string,
    "last-name": string,
    username: string,
    password: string,
    email: string,
    avatar: string,
}

export {User, LoginUser, NewUser, UserForm};
