import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { AllData, getProductById, removeProduct } from "../repository/product.repository";
import { createProduct as createNewProduct } from "../repository/product.repository";
import { verifyToken } from "@/server/services/jwtToken";
const getAllData = async (req: NextRequest) => {
    try {
        const cookie = await cookies();
        const token = cookie.get("userToken");
        if (!token) {
            return Response.json({ message: "Unauthorized", success: false, status: 400 });
        }
        const decodedToken: any = verifyToken(token?.value);
        if (!decodedToken.isAdmin) {
            return Response.json({ message: "Unauthorized", success: false, status: 400 });
        }
        const [categories, providers, colors, sizes] = await AllData();
        if (!categories) {
            return Response.json({ message: "First Create Categories", success: false, status: 400 });
        }
        if (!colors) {
            return Response.json({ message: "First Create Colors", success: false, status: 400 });
        }
        if (!sizes) {
            return Response.json({ message: "First Create Sizes", success: false, status: 400 });
        };

        return Response.json({ categories, providers, colors, sizes, success: true, status: 200 });
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 400 });
    }
};

const createProduct = async (req: NextRequest) => {
    try {
        const cookie = await cookies();
        const token = cookie.get("userToken");
        if (!token) {
            return Response.json({ message: "Unauthorized", success: false, status: 400 });
        }
        const decodedToken: any = verifyToken(token?.value);
        if (!decodedToken.isAdmin) {
            return Response.json({ message: "Unauthorized", success: false, status: 400 });
        }
        const body = await req.json();
        const {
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
        if (!images) {
            return Response.json({ message: "Images are required", success: false, status: 400 });
        }
        if (!name) {
            return Response.json({ message: "Name is required", success: false, status: 400 });
        }
        if (!description) {
            return Response.json({ message: "Description is required", success: false, status: 400 });
        }
        if (!discount) {
            return Response.json({ message: "Discount is required", success: false, status: 400 });
        }
        if (!price) {
            return Response.json({ message: "Price is required", success: false, status: 400 });
        }
        if (!isFeatured) {
            return Response.json({ message: "isFeatured is required", success: false, status: 400 });
        }
        if (!isArchived) {
            return Response.json({ message: "isArchived is required", success: false, status: 400 });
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
        const newProduct = await createNewProduct({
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
        if (!newProduct) {
            return Response.json({ message: "Product is not Created", success: false, status: 400 });
        }

        return Response.json({ message: "Product Created Successfully", success: true, status: 200 });

    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

const deleteProduct = async (req: NextRequest) => {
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
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    };
    const deletedProduct = await removeProduct({ id: id });
    if (!deletedProduct) {
        return Response.json({ message: "Product is not deleted", success: false, status: 400 });
    }
    return Response.json({ message: "Product Deleted Successfully", success: true, status: 200 });
}

const getProductWithAllRelatedCollections = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    };
    const [product, categories, providers, colors, sizes] = await getProductById({ id: id });
    if (!product) {
        return Response.json({ message: "Product Does Not Exists", success: false, status: 400 });
    };
    if (!categories) {
        return Response.json({ message: "First Create Categories", success: false, status: 400 });
    }
    if (!colors) {
        return Response.json({ message: "First Create Colors", success: false, status: 400 });
    };
    if (!sizes) {
        return Response.json({ message: "First Create Sizes", success: false, status: 400 });
    }
    return Response.json({ product, categories, providers, colors, sizes, success: true, status: 200 });
}

export { getAllData as GET, createProduct as POST, deleteProduct as DELETE, getProductWithAllRelatedCollections as PATCH };