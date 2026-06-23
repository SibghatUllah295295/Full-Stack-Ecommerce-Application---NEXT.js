import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
import { createNewSize, getAllSizes, removeSize, updateSizeById } from "../repository/size.repository";


const allSizes = async (req: NextRequest) => {

    const sizes = await getAllSizes();
    if (!sizes) {
        return Response.json({ message: "No Sizes", success: false, status: 400 });
    }
    return Response.json({ sizes, success: true, status: 200 });
}

const createSize = async (req: NextRequest) => {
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
    const { name, value } = body;

    if (!name) {
        return Response.json({ message: "Name is Required", success: false, status: 400 });
    }
    if (!value) {
        return Response.json({ message: "Size Value is Required", success: false, status: 400 });
    };

    const newSize = await createNewSize({ name: name, value: value });
    if (!newSize) {
        return Response.json({ message: "Size is not created", success: false, status: 400 });
    }
    return Response.json({ message: "Size created successfully", success: true, status: 200 });
}

const updateSize = async (req: NextRequest) => {
    try {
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
        const { id, name, value } = body;
        if (!id) {
            return Response.json({ message: "Id is Required", success: false, status: 400 });
        };
        if (!name) {
            return Response.json({ message: "Name is Required", success: false, status: 400 });
        };
        if (!value) {
            return Response.json({ message: "Value is required", success: false, status: 400 });
        };
        const updatedSize = await updateSizeById({ id: id, name: name, value: value });
        if (!updatedSize) {
            return Response.json({ message: "Size is not updated", success: false, status: 400 });
        }
        return Response.json({ message: "Size Updated Successfully", success: true, status: 200 });
    }
    catch (err) {
        return Response.json({ message: "Internal Server Error", success: false, status: 400 });
    }
}

const deleteSize = async (req: NextRequest) => {
    try {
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
            return Response.json({ message: "Id is Required", success: false, status: 404 });
        }
        const deletedSize = await removeSize({ id: id });
        if (!deletedSize) {
            return Response.json({ message: "Size is not Deleted", success: false, status: 400 });
        }
        return Response.json({ message: "Size Deleted Successfully", success: true, status: 200 });
    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 505 });
    }

}

export { allSizes as GET, createSize as POST, updateSize as PATCH, deleteSize as DELETE };