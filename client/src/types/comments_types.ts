import { User } from "./user_types"

type Comment = {
    comment_id: number,
    content: string,
    created_at: Date,
    product_id: number,
    user_id: number,
    username: string,
    avatar: string,
}

export {Comment}
