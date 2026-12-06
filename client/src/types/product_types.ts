type Product = {
    product_id: number,
    user_id: number,
    title: string,
    condition: number,
    description?: string,
    quantity?: number,
    is_sold: number,
    image: string,
    price: number,
    street_address: string,
    city: string,
    postal_code: string,
    category_name: string,
    category_id: number,
    seller: string,
    created_at: Date,
}

interface ProductForm {
    title: string,
    condition: number,
    description: string,
    image: string,
    price: number,
    "street-address": string,
    city: string,
    "postal_code": string,
    category: number,
}

interface CreatedProduct {
    message: string,
    result: Product,
}

export {Product, ProductForm, CreatedProduct};
