import { NextRequest, NextResponse } from "next/server";
import { createCategory as categoryCreation, deleteCategoryById, getAllCategories, updateCategory } from "../repository/category.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";

const getCategories = async (req: NextRequest) => {
    const categories = await getAllCategories();
    if (!categories) {
        return Response.json({ message: "Categories not found", success: false, status: 400 });
    }
    return Response.json({ categories, success: true, status: 200 });
}

const createCategory = async (req: NextRequest) => {

    const body = await req.json();
    const { imageUrl, name, billboardId } = body;

    if (!imageUrl) {
        return Response.json({ message: "Image Url is required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is Required", success: false, status: 400 });
    }
    if (!billboardId) {
        return Response.json({ message: "Billboard Id is Required", success: false, status: 400 });
    }
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }

    const category = await categoryCreation({ imageUrl: imageUrl, name: name, billboardId: billboardId });
    if (!category) {
        return Response.json({ message: "Category Not Created", success: false, status: 400 });
    }
    return Response.json({ message: "Category Created Successfully", success: true, status: 200 });
}

const deleteCategory = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    }
    const category = deleteCategoryById({ id: id });
    if (!category) {
        return Response.json({ message: "Category is not Deleted", success: false, status: 400 });
    }
    return Response.json({ message: "Category delete Successfully", success: true, status: 200 });
}

const editCategory = async (req: NextRequest) => {
    const body = await req.json();
    const { id, imageUrl, name, billboardId } = body;
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    }
    if (!imageUrl) {
        return Response.json({ message: "Image Url is Required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is Required", success: false, status: 400 });
    }
    if (!billboardId) {
        return Response.json({ message: "Billboard Id is Required", success: false, status: 400 });
    }
    const updatedCategory = await updateCategory({ id: id, imageUrl: imageUrl, name: name, billboardId: billboardId });
    if (!updatedCategory) {
        return Response.json({ message: "Category not updated", success: false, status: 400 });
    }
    return Response.json({ message: "Category updated successfully", success: true, status: 200 });
}

export { getCategories as GET, createCategory as POST, deleteCategory as DELETE, editCategory as PATCH };