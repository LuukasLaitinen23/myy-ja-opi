import { fetchData } from "./functions";
import { Comment } from "./types/comments_types";
const apiUrl = "http://127.0.0.1:3000/api/"

const getAllProductComments = async (product_id: number) => {
    return await fetchData(`${apiUrl}comments/product/${product_id}`);
}

const renderProductComments = (comments: Comment[]) => {
    const commentSection = document.querySelector("#product-comment-section")!

    for (const comment of comments) {
        // variables
        const {comment_id, content, username, user_id} = comment;
        const avatar = comment.avatar || "images/user-svgrepo-com.svg";
        const created_at = new Date(comment.created_at).toLocaleDateString()

        const commentHtml = `<div id="comment-${comment_id}" class="flex flex-row bg-gray-200 gap-2 p-3 rounded-3xl">
            <img src="${avatar}" id="comment-${comment_id}-avatar" class="size-20 rounded-full bg-white">
            <div>
              @<a id="comment-${comment_id}-username" href="users/${user_id}">${username}</a>
              <span id="comment-${comment_id}-timestamp" class="text-gray-500">${created_at}</span>
              <p id="comment-${comment_id}-body">${content}</p>
            </div>
          </div>`
        commentSection.innerHTML += commentHtml;
    }
}

export{}
