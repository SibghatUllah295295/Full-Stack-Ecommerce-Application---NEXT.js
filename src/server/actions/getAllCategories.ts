import { getAllCategories as allCategories } from "@/app/(Backend)/api/repository/categories.respository"
export const getAllCategories = async () => {
    const categories = await allCategories();
    if (!categories) {
        return [];
    };
    return categories;
}