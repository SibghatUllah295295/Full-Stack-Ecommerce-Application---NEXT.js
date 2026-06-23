import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { allProducts, editProduct } from "../../repository/product.repository";
import { verifyToken } from "@/server/services/jwtToken";

const getAllProducts = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const products = await allProducts();
    if (!products) {
        return Response.json({ success: false, status: 400 });
    }
    return Response.json({ products, success: true, status: 200 });

}

const updateProduct = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    let {
        id,
        images,
        name,
        description,
        discount,
        price,
        isFeatured,
        isArchived,
        categoryId,
        providerId,
        colorId,
        sizeId,
    } = body;
    if (isFeatured === '') {
        return Response.json({ message: "Is Featured is Required", success: false, status: 400 });
    }
    if (isArchived === '') {
        return Response.json({ message: "Is Archived is Required", success: false, status: 400 });
    }
    if (typeof isFeatured === 'string') {
        isFeatured = isFeatured === 'true' ? true : false;
    }
    if (typeof isArchived === 'string') {
        isArchived = isArchived === 'true' ? true : false;
    }
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    if (!images) {
        return Response.json({ message: "Images are required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    }
    if (!description) {
        return Response.json({ message: "Description is required", success: false, status: 400 });
    }
    if (price === 0) {
        return Response.json({ message: "Price is required", success: false, status: 400 });
    }
    if (!categoryId) {
        return Response.json({ message: "Category is required", success: false, status: 400 });
    }
    if (!colorId) {
        return Response.json({ message: "Color is required", success: false, status: 400 });
    }
    if (!sizeId) {
        return Response.json({ message: "Size is required", success: false, status: 400 });
    }

    const updatedProduct = await editProduct({
        id: id,
        Images: images,
        name: name,
        description: description,
        discount: discount,
        price: price,
        isFeatured: isFeatured,
        isArchived: isArchived,
        categoryId: categoryId,
        providerId: providerId,
        colorId: colorId,
        sizeId: sizeId,
    });

    if (!updatedProduct) {
        return Response.json({ message: "Product is not updated", success: false, status: 400 });
    };
    return Response.json({ message: 'Product Updated Successfully', success: true, status: 200 });
}

export { getAllProducts as GET, updateProduct as POST };