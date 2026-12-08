import { fetchData } from "./functions";
import { Comment, CreatedComment } from "./types/comments_types";
import { apiUrl, imgUrl } from "./variables";

const getAllProductComments = async (product_id: number): Promise<Comment[]> => {
    return await fetchData(`${apiUrl}comments/product/${product_id}`);
}

const postComment = async (): Promise<CreatedComment | void> => {

    const token = window.localStorage.getItem("token");

    if (!token) {
        console.log("Not logged in")
        return
    }

    const commentContent: HTMLFormElement = document.querySelector("#comment-content")!;
    const url = new URL(window.location.href);
    const id: number = Number(url.search.split('=')[1]);

    const comment = {
        content: commentContent.value,
        product_id: id
    }

    const options: RequestInit = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(comment),
    }

    return await fetchData(`${apiUrl}comments`, options)
}

const renderProductComments = (comments: Comment[]) => {
    const commentSection = document.querySelector("#product-comment-section")!
    for (const comment of comments) {
        // variables
        const {comment_id, content, username, user_id} = comment;
        const avatar = comment.avatar || "images/user-svgrepo-com.svg";
        const created_at = new Date(comment.created_at).toLocaleDateString()

        const commentHtml = `<a href="user.html?=${user_id}" id="comment-${comment_id}" class="flex flex-row bg-gray-100 gap-2 p-3 rounded-3xl dark:bg-gray-800">
            <img src="${imgUrl}${avatar}" id="comment-${comment_id}-avatar" class="size-20 rounded-full bg-white" alt="Käyttäjän profiilikuva">
            <div>
              <p id="comment-${comment_id}-username" class="text-blue-600 font-bold dark:text-blue-500">${username}</p>
              <span id="comment-${comment_id}-timestamp" class="text-gray-500">${created_at}</span>
              <p id="comment-${comment_id}-body">${content}</p>
            </div>
          </a>`
        commentSection.innerHTML += commentHtml;
    }
}

export{getAllProductComments, postComment, renderProductComments}
