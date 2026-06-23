import { NextRequest, NextResponse } from "next/server";
import { getProductByIdWithAllRelations, getSortedProducts, getRelatedProducts } from "../../repository/product.repository";

const getProductById = async (req: NextRequest) => {
    try {
        const searchParams = req.nextUrl.searchParams;
        const productId: string = searchParams.get("productId") as string;
        if (!productId) {
            return Response.json({ message: "Id Is Required", success: false, status: 400 });
        }

        const product = await getProductByIdWithAllRelations({ productId: productId });
        if (!product) {
            return Response.json({ message: "Product Not Found", success: false, status: 404 });
        }
        const relatedProducts = await getRelatedProducts({ id: product?.id, categoryId: product?.categoryId });
        if (!relatedProducts) {
            return Response.json({ relatedProducts: [], success: false, status: 404 });
        };
        return Response.json({ product, relatedProducts, success: true, status: 200 })
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

const sortProduct = async (req: NextRequest) => {

    try {
        const body = await req.json();
        const { categoryId, selectedSort } = body;
        if (!categoryId) {
            return Response.json({ message: "CategoryId Is Reqruied", success: false, status: 400 });
        }
        if (!selectedSort) {
            return Response.json({ message: "Select Filter", success: false, status: 400 });
        }

        let products;
        if (selectedSort === 'lth') {
            products = await getSortedProducts({ categoryId: categoryId, format: 'lth' });
        }

        if (selectedSort === 'htl') {
            products = await getSortedProducts({
                categoryId: categoryId,
                format: "htl",
            });
        }

        if (selectedSort === 'atz') {
            products = await getSortedProducts({ categoryId: categoryId, format: 'atz' });
        }

        if (selectedSort === 'zta') {
            products = await getSortedProducts({ categoryId: categoryId, format: 'zta' });
        }

        if (!products) {
            return Response.json({ products: [], success: true, status: 404 });
        };

        return Response.json({ products, success: true, status: 200 });
    }
    catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

const relatedProducts = async (req: NextRequest) => {
    const body = await req.json();
    const { id, categoryId } = body;
    if (!id) {
        return Response.json({ message: "Id is Required", success: false, status: 400 });
    };
    if (!categoryId) {
        return Response.json({ message: "CategoryId is Required", success: false, status: 400 });
    };
    const relatedProducts = await getRelatedProducts({ id: id, categoryId: categoryId });
    if (!relatedProducts) {
        return Response.json({ relatedProducts: [], success: true, status: 404 });
    }
    return Response.json({ relatedProducts, success: true, status: 200 });
}

export { getProductById as GET, sortProduct as PATCH, relatedProducts as POST };