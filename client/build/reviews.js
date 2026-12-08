import { fetchData } from "./functions";
import { apiUrl } from "./variables";

const getUserReceivedReviews = async (user_id) => {
    return await fetchData(`${apiUrl}reviews/seller/${user_id}`);
};

const openReviewDialog = () => {
    const modal = document.querySelector("#review-dialog");
    const form = document.querySelector("#review-form");
    const rating = document.querySelector("#rating");
    const submitBtn = form.querySelector('input[type="submit"]');

    const sellerUsername = document.querySelector("#product-seller-name")?.textContent;
    document.querySelector("#review-dialog-user").textContent = `${sellerUsername}`;

    // nollataan tähdet (ei form.reset(), ettei seller_id tyhjene)
    rating.value = 0;
    rating.dispatchEvent(new Event("input"));

    modal.showModal();

    // back out of dialog (once = kuuntelija poistuu käytön jälkeen)
    document.querySelector("#review-dialog-close").addEventListener(
        "click",
        () => modal.close(),
        { once: true }
    );

    // onsubmit korvaa edellisen käsittelijän, joten niitä ei kerry
    form.onsubmit = async (evt) => {
        evt.preventDefault();
        submitBtn.disabled = true;
        try {
            const review = new FormData(form);
            const response = await postReview(review);
            if (response?.review_id) {
                window.location.reload();
            }
        }
        catch (error) {
            console.log(error.message);
        }
        finally {
            // tähdet päättävät, onko nappi käytössä
            submitBtn.disabled = Number(rating.value) < 1;
        }
    };
};

const postReview = async (form) => {
    const token = window.localStorage.getItem("token");
    if (!token) {
        console.log("Not logged in");
        return;
    }
    const review = {
        seller_id: Number(form.get("seller_id")),
        rating: Number(form.get("rating"))
    };
    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify(review),
    };
    return await fetchData(`${apiUrl}reviews`, options);
};

const renderUserPageReviews = (reviews) => {
    // alaosan täydelliset arvostelut missä päiväys arvostelija yms
    if (reviews.length > 0) {
        const reviewsContainer = document.querySelector("#reviews-container");
        reviewsContainer.innerHTML = "";
        for (const review of reviews) {
            const { review_id, reviewer_id, reviewer_username, rating } = review;
            const created_at = new Date(review.created_at).toLocaleDateString();
            const reviewHtml = `
            <div class="review-card flex flex-col gap-3 bg-white p-4 shadow-md rounded-3xl min-w-[260px]"
            data-stars="${rating}">
                <a href="user.html?=${reviewer_id}" class="text-lg flex flex-row gap-2">
                    <p class="font-semibold">${reviewer_username}</p>
                    <span id="review-${review_id}-timestamp" class="text-gray-500">${created_at}</span>
                </a>
                <p class="text-lg"><span class="review-stars">${rating}</span>/5 tähteä</p>
            </div>`;
            reviewsContainer.innerHTML += reviewHtml;
        }
    }
};

const calculateAverage = (reviews) => {
    let sum = 0;
    let avg = 0;
    if (reviews.length > 0) {
        for (const review of reviews) {
            sum += review.rating;
        }
        avg = Math.round(sum / reviews.length);
    }
    return avg;
};

const calculateUserReviewAverages = () => {
    // Laskee profiilisivulla olevien arvosteluiden keskiarvon
    // Sitten visualisoi ne tähtinä
    const reviews = document.querySelectorAll('.review-card');
    const total = [...reviews].reduce((sum, r) => sum + Number(r.dataset.stars || 0), 0);
    const average = reviews.length ? total / reviews.length : 0;
    document.getElementById('rating-average').textContent = average.toFixed(1);
    document.getElementById('rating-count').textContent = `(${reviews.length} arvostelua)`;
    document.getElementById('user-rating').textContent = average.toFixed(1);
    const filled = Math.round(average);
    document.querySelectorAll('#rating-stars i').forEach((star, i) => {
        star.className = i < filled
            ? 'fa-solid fa-star text-yellow-400'
            : 'fa-regular fa-star text-gray-300';
    });
};

export { getUserReceivedReviews, openReviewDialog, postReview, renderUserPageReviews, calculateAverage, calculateUserReviewAverages };
