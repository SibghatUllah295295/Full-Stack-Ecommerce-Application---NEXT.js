import { NextRequest, NextResponse } from "next/server";
import { editProvider } from "../../repository/provider.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";

const updateProvider = async (req: NextRequest) => {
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
    const { id, name, companyName, email, phone } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    }
    if (!companyName) {
        return Response.json({ message: "CompanyName is required", success: false, status: 400 });
    }
    if (!email) {
        return Response.json({ message: "Email is required", success: false, status: 400 });
    }
    if (!phone) {
        return Response.json({ message: "Phone Number is required", success: false, status: 400 });
    }

    const updatedProvider = await editProvider({ id: id, name: name, companyName: companyName, email: email, phone: phone });
    if (!updatedProvider) {
        return Response.json({ message: "Provider is not updated", success: false, status: 400 });
    }
    return Response.json({ message: "Provider Updated Successfully", success: true, status: 200 });
}

export { updateProvider as POST };