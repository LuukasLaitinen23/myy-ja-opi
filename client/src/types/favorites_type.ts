type Favorite = {
    product_id: number, // which product was faved
    user_id: number, // who faved
    image?: string,
    price?: number,
    title?: string,
}

interface SendFave {
    product_id: number
}

export {Favorite, SendFave};
