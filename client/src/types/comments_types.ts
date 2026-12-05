type Comment = {
    comment_id: number,
    content: string,
    created_at: Date,
    product_id: number,
    user_id: number,
    username: string,
    avatar: string,
}

interface CreatedComment {
    message: string,
    result: {
        comment_id: number
    }
}

export {Comment, CreatedComment}
