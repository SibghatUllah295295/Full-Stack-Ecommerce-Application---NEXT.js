import { NextRequest, NextResponse } from "next/server";
import { getAllProducts, getPageProductsWithBoth, getPageProductsWithoutFields, getPageProductsWithSearch, getPageProductsWithSort, getProductForCategory, getProductOfThisCategory } from "../repository/product.repository";

const getProducts = async (req: NextRequest) => {
    try {
        const searchParams = req.nextUrl.searchParams;
        const page: any = Number(searchParams.get("page"));
        const search: string = searchParams.get("search") as string;
        const sortValue: string = searchParams.get("sortValue") as string;
        const limit = 12;

        const skip = (page - 1) * limit;
        const take = limit;

        let products;
        const allProducts = await getAllProducts();
        if (search?.length == 0 && sortValue?.length == 0) {
            products = await getPageProductsWithoutFields({ skip: skip, take: take });
            if (!products) {
                return Response.json({ products: [], totalPages: 0, totalResults: 0, success: true, status: 404 });
            }
            return Response.json({ products, totalPages: Math.ceil(allProducts.length / limit), totalResults: products.length, success: true, status: 200 });
        };

        if (search?.length > 0 && sortValue?.length == 0) {
            products = await getPageProductsWithSearch({ skip: skip, take: take, search: search });
            if (!products) {
                return Response.json({ products: [], totalPages: 0, totalResults: 0, success: true, status: 404 });
            };
            return Response.json({ products, totalPages: Math.ceil(allProducts.length / limit), totalResults: products.length, success: true, status: 200 });
        };

        if (search?.length == 0 && sortValue?.length > 0) {
            products = await getPageProductsWithSort({ skip: skip, take: take, sortValue: sortValue });
            if (!products) {
                return Response.json({ products: [], success: true, totalPages: 0, totalResults: 0, status: 404 });
            };
            return Response.json({ products, totalPages: Math.ceil(allProducts.length / limit), totalResults: products.length, success: true, status: 200 });
        }

        if (search?.length > 0 && sortValue?.length > 0) {
            products = await getPageProductsWithBoth({ skip: skip, take: take, search: search, sortValue: sortValue });
            if (!products) {
                return Response.json({ products: [], totalPages: 0, totalResults: 0, success: false, status: 404 });
            };
            return Response.json({ products, totalPages: Math.ceil(allProducts.length / limit), totalResults: products.length, success: true, status: 200 });
        }

    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

const getProductByCidAndName = async (req: NextRequest) => {
    try {

        const body = req.json();
        const { id, name } = await body;
        if (!id) {
            return Response.json({ message: "Id Is Reqruied", success: false, status: 400 });
        }
        if (!name) {
            const products = await getProductOfThisCategory({ categoryId: id });
            return Response.json({ products, success: true, status: 200 });
        }

        const products = await getProductForCategory({ categoryId: id, name: name });
        if (!products) {
            return Response.json({ products: [], success: true, status: 404 });
        }

        return Response.json({ products, success: true, status: 200 });
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

const getProductForSpecificCategory = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id Is Requried", success: false, status: 400 });
    }
    const products = await getProductOfThisCategory({ categoryId: id });
    if (!products) {
        return Response.json({ products: [], success: true, status: 404 });
    }
    return Response.json({ products, success: true, status: 200 });
}

export { getProducts as GET, getProductByCidAndName as PATCH, getProductForSpecificCategory as POST };