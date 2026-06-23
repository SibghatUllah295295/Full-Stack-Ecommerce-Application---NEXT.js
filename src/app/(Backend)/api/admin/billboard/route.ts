import { NextRequest, NextResponse } from "next/server";

import { createBillboard as createNewBillboard, allBillboards, deleteBillboardById, updateBillboardById } from "../repository/billboard.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
const getAllBillboards = async (req: NextRequest) => {
    const billboards = await allBillboards();

    if (!billboards) {
        return Response.json({ message: "Billboards not found", success: false, status: 400 });
    }

    return Response.json({ billboards: billboards, success: true, status: 200 });
}

// export const getAllBillboards = async (req: NextRequest, context: { params: { id: string } }) => {
//     const billboards = await allBillboards();

//     if (!billboards) {
//         return NextResponse.json({ message: "Billboards not found", success: false }, { status: 400 });
//     }

//     return NextResponse.json({ billboards, success: true }, { status: 200 });
// }

const createBillboard = async (req: NextRequest) => {
    const body = await req.json();
    const { fileUrl, name } = body;
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }

    if (!fileUrl) {
        return Response.json({ message: "File Url is required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    }

    const billboard = await createNewBillboard({ fileUrl: fileUrl, name: name });
    if (!billboard) {
        return Response.json({ message: "Billboard not created", success: false, status: 400 });
    }

    return Response.json({ message: "Billboard Created Successfully", success: true, status: 200 });
}

const deleteBillboard = async (req: NextRequest) => {
    const body = await req.json();
    const { billboardId } = body;
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    if (!billboardId) {
        return Response.json({ message: "Billboard Id is required", success: false, status: 400 });
    }

    const deletedBillboard = await deleteBillboardById({ id: billboardId });
    if (!deletedBillboard) {
        return Response.json({ message: "Billboard not deleted", success: false, status: 400 });
    };
    return Response.json({ message: "Billboard Deleted Successfully", success: true, status: 200 });
}

const updateBillboard = async (req: NextRequest) => {
    const body = await req.json();
    const { fileUrl, name, id } = body;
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
        return Response.json({ message: "Billboard Id not found", success: false, status: 400 });
    }
    if (!fileUrl) {
        return Response.json({ message: "File Url is required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    }
    const updatedBillboard = await updateBillboardById({ id: id, fileUrl: fileUrl, name: name });
    if (!updatedBillboard) {
        return Response.json({ message: "User not updated", success: false, status: 400 });
    };

    return Response.json({ message: "Billboard Updated Successfully", success: true, status: 200 });
}

export { getAllBillboards as GET, createBillboard as POST, deleteBillboard as DELETE, updateBillboard as PATCH };