import { NextRequest, NextResponse } from "next/server";

import { getSearchedProducts } from "../repository/product.repository";

const findSearchedProducts = async (req: NextRequest) => {
    try {
        const body = await req.json();
        const { name } = body;
        if (!name) {
            return Response.json({ products: [], success: true, status: 404 });
        };
        const products = await getSearchedProducts({ name: name });
        if (!products) {
            return Response.json({ products: [], success: true, status: 404 });
        };
        return Response.json({ products, success: true, status: 200 });
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 500 });
    }
}

export { findSearchedProducts as PATCH };