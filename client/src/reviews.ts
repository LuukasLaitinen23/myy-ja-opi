import { fetchData } from "./functions";
import { apiUrl } from "./variables";

const getUserReceivedReviews = async (user_id: number): Promise<Review[]> => {
    return await fetchData(`${apiUrl}reviews/seller/${user_id}`);
}

const openReviewDialog = () => {
    const modal: HTMLDialogElement = document.querySelector("#review-dialog")!;
    modal.showModal()
    const sellerUsername = document.querySelector("#product-seller-name")?.textContent;
    document.querySelector("#review-dialog-user")!.textContent = `${sellerUsername}`;

    // back out of dialog
    const cancel = document.querySelector("#review-dialog-close")!;

    cancel.addEventListener("click", function () {
        modal.close();
    })

    const form = document.querySelector("#review-form")!;

    form.addEventListener("submit", async function (evt) {
        evt.preventDefault();

        try {
            const review = new FormData(form);
            const response = await postReview(review)
            if (response.review_id) {
                window.location.reload();
            }
        } catch (error) {
            console.log(error.message);
        }
    })

}

const postReview = async (form: FormData): Promise<Review | void> => {

    const token = window.localStorage.getItem("token");

    if (!token) {
        console.log("Not logged in")
        return
    }

    const review = {
        seller_id: form.get("seller_id"),
        rating: form.get("rating")
    }

    const options: RequestInit = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(review),
    }

    return await fetchData(`${apiUrl}reviews`, options)
}

const renderUserPageReviews = (reviews: Review[]) => {
    // alaosan täydelliset arvostelut missä päiväys arvostelija yms
    if (reviews.length > 0) {
        const reviewsContainer = document.querySelector("#reviews-container")!;
        reviewsContainer.innerHTML = ""
        for (const review of reviews) {
            const {review_id, reviewer_id, reviewer_username, rating} = review;
            const created_at = new Date(review.created_at).toLocaleDateString()
            const reviewHtml = `
            <div class="review-card flex flex-col gap-3 bg-white p-4 shadow-md rounded-3xl min-w-[260px] dark:bg-gray-800"
            data-stars="${rating}">
                <a href="user.html?=${reviewer_id}" class="text-lg flex flex-row gap-2">
                    <p class="font-semibold text-blue-500">${reviewer_username}</p>
                    <span id="review-${review_id}-timestamp" class="text-gray-500">${created_at}</span>
                </a>
                <p class="text-lg"><span class="review-stars">${rating}</span>/5 tähteä</p>
            </div>`;
            reviewsContainer.innerHTML += reviewHtml;
        }
    }
}

const calculateAverage = (reviews: Review[]) => {
    let sum = 0;
    let avg = 0;
    if (reviews.length > 0){
        for (const review of reviews) {
            sum += review.rating;
        }
        avg = Math.round(sum / reviews.length);
    }
    return avg
}

const calculateUserReviewAverages = () => {
    // Laskee profiilisivulla olevien arvosteluiden keskiarvon
    // Sitten visualisoi ne tähtinä
    const reviews = document.querySelectorAll('.review-card');
    const total = [...reviews].reduce((sum, r) => sum + Number(r.dataset.stars || 0), 0);
    const average = reviews.length ? total / reviews.length : 0;

    document.getElementById('rating-average')!.textContent = average.toFixed(1);
    document.getElementById('rating-count')!.textContent = `(${reviews.length} arvostelua)`;
    document.getElementById('user-rating')!.textContent = average.toFixed(1);

    const filled = Math.round(average);
    document.querySelectorAll('#rating-stars i').forEach((star, i) => {
      star.className = i < filled
        ? 'fa-solid fa-star text-yellow-400'
        : 'fa-regular fa-star text-gray-300';
    });
}

export{getUserReceivedReviews, openReviewDialog, postReview, renderUserPageReviews, calculateAverage, calculateUserReviewAverages}
