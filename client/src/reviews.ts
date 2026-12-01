const apiUrl = "http://127.0.0.1:3000/api/"

const getUserReceivedReviews = async (user_id: number) => {
    try{
        const response = await fetch(`${apiUrl}reviews/seller/${user_id}`);
        if (!response.ok) throw new Error('Invalid input!');
        const jsonData = await response.json();
        console.log(jsonData);
        return jsonData

    } catch (error){
        console.log(error);
    }
}

const renderUserPageReviews = (reviews: Review[]) => {
    // alaosan täydelliset arvostelut missä päiväys arvostelija yms
    if (reviews.length > 0) {
        const reviewsContainer = document.querySelector("#user-reviews-container")!;
        reviewsContainer.innerHTML = ""
        for (const review of reviews) {
            const {review_id, reviewer_id, reviewer_username, rating} = review;
            const created_at = new Date(review.created_at).toLocaleDateString()
            const reviewHtml = `
            <div id="review-${review_id}"
            class="flex flex-col gap-2 bg-white p-3 shadow-md shadow-black-950 rounded-3xl min-w-[200px]">
            <div class="flex flex-row gap-2">
                <a href="user/${reviewer_id}" class="font-bold">@${reviewer_username}</a><span id="review-${review_id}-timestamp" class="text-gray-500">${created_at}</span>
            </div>
            <p>${rating}/5 tähteä</p>
            </div>`
            reviewsContainer.innerHTML += reviewHtml;
        }
    }
}

const renderUserRatingAverage = (reviews: Review[]) => {
    // sivun yläosan keskiarvo arvosteluista
    // ei tee mitään jos ei ole arvosteluja
    if (reviews.length > 0) {
        let average = 0;
        const ratingContainer = document.querySelector("#user-rating")!;
        for (const review of reviews) {
            average += review.rating;
        }
        average = average/reviews.length
        ratingContainer.innerHTML = `${average}`;
    }

}

renderUserRatingAverage(await getUserReceivedReviews(2));
export{}
