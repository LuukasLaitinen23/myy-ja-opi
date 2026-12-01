import { fetchData } from "./functions";

const apiUrl = "http://127.0.0.1:3000/api/"

const getUserReceivedReviews = async (user_id: number) => {
    return await fetchData(`${apiUrl}reviews/seller/${user_id}`);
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
            <div class="review-card flex flex-col gap-3 bg-white p-4 shadow-md rounded-3xl min-w-[260px]"
            data-stars="${rating}">
                <div class="text-lg flex flex-row gap-2">
                    <a class="font-semibold" href="user/${reviewer_id}">@${reviewer_username}</a>
                    <span id="review-${review_id}-timestamp" class="text-gray-500">${created_at}</span>
                </div>
                <p class="text-lg"><span class="review-stars">${rating}</span>/5 tähteä</p>
            </div>`;
            reviewsContainer.innerHTML += reviewHtml;
        }
    }
}

const renderUserRatingAverage = (reviews: Review[]) => {
    // sivun yläosan keskiarvo arvosteluista
    // ei tee mitään jos ei ole arvosteluja
    if (reviews.length > 0) {
        let average = 0;
        for (const review of reviews) {
            average += review.rating;
        }
        average = average/reviews.length
        document.querySelector("#user-rating")!.textContent = `${average}`;
    }
}

const calculateUserReviewAverages = () => {
    // Arvostelujen keskiarvo ja tähdet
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

renderUserPageReviews(await getUserReceivedReviews(1));
calculateUserReviewAverages();

export{}
