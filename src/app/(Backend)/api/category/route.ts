import { NextRequest, NextResponse } from "next/server";
import { getAllCategories, getCategoryByName, getCategoryById, getAllData } from "../repository/categories.respository";


const Categories = async (req: NextRequest) => {
    try {
        const categories = await getAllCategories();
        if (!categories) {
            return Response.json({ categories: [], success: true, status: 404 });
        }
        return Response.json({ categories, success: true, status: 200 });
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 200 });
    }
}

const getCategoryOnName = async (req: NextRequest) => {
    const body = await req.json();
    const { name } = body;
    if (!name) {
        const categories = await getAllCategories();
        return Response.json({ categories: categories, success: true, status: 400 });
    }
    const categories: any = await getCategoryByName({ name: name });
    if (!categories && categories.length === 0) {
        return Response.json({ categories: [], success: true, status: 404 });
    };
    return Response.json({ categories, success: true, status: 200 });
}

const getCategory = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id Required", success: false, status: 400 });
    }
    const [category, products] = await getAllData({ id: id });
    if (!category) {
        return Response.json({ message: "Category Not Found", success: false, status: 404 });
    }
    if (!products) {
        return Response.json({ products: [], success: true, status: 404 });
    }
    return Response.json({ category, products, success: true, status: 200 });
}

export { Categories as GET, getCategoryOnName as PATCH, getCategory as POST };