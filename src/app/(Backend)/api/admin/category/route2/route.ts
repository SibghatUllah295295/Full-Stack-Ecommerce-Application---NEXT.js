import { NextRequest, NextResponse } from "next/server";
import { getCategoryById } from "../../repository/category.repository";
import { allBillboards } from "../../repository/billboard.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
const getCategory = async (req: NextRequest) => {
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
    const category = await getCategoryById({ id: id });
    if (!category) {
        return Response.json({ message: "Category Not Found", success: false, status: 400 });
    }
    const billboards = await allBillboards();
    return Response.json({ category, billboards, success: true, status: 200 });
}

export { getCategory as POST };