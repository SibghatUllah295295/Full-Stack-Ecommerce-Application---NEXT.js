import { getFeaturedProducts } from "@/app/(Backend)/api/repository/product.repository"

export const getAllFeaturedProducts = async () => {
    const featuredProducts = await getFeaturedProducts();
    if (!featuredProducts) {
        return [];
    }
    return featuredProducts;
}