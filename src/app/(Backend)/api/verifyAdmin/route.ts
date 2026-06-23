import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

import { verifyToken } from "@/server/services/jwtToken";
const verifyAdmin = async (req: NextRequest) => {
    const cookie = await cookies();

    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }

    return Response.json({ isAuthorized: true, isAdmin: decodedToken.isAdmin, success: true, status: 200 });
}

export { verifyAdmin as GET };