type User = {
    user_id: number,
    first_name: string,
    last_name: string,
    username: string,
    email: string,
    user_level: number,
    avatar?: string,
    created_at: Date,
}

interface LoginUser {
    message: string;
    token: string;
    data: User;
}

export {User, LoginUser};
