import { NextRequest, NextResponse } from "next/server";
import { findBillboardById } from "../../repository/billboard.repository";

import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";

const getBillboardById = async (req: NextRequest) => {
    const body = await req.json();
    const { id } = body; const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    const billboard = await findBillboardById({ id: id });
    if (!billboard) {
        return Response.json({ message: "Billboard Not Found", success: false, status: 400 });
    };
    return Response.json({ billboard, success: true, status: 200 });
}

export { getBillboardById as POST };