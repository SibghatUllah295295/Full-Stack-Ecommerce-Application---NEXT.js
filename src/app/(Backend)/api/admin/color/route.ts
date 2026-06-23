import { NextRequest, NextResponse } from "next/server";
import { createNewColor, deleteColor, getAllColors, updateColor as UpdateColor } from "../repository/color.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";


const allColors = async (req: NextRequest) => {
    const colors = await getAllColors();
    if (!colors) {
        return Response.json({ message: "No Colors Found", success: false, status: 404 });
    };
    return Response.json({ colors, success: true, status: 200 });
}

const createColor = async (req: NextRequest) => {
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
        return Response.json({ message: "Color is Required", success: false, status: 400 });
    };

    const newColor = await createNewColor({ name: name, value: value });
    if (!newColor) {
        return Response.json({ message: "Color is not created", success: false, status: 400 });
    }
    return Response.json({ message: "Color created successfully", success: true, status: 200 });
}

const removeColor = async (req: NextRequest) => {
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
    const deletedColor = await deleteColor({ id: id });
    if (!deletedColor) {
        return Response.json({ message: "Color is not deleted", success: false, status: 400 });
    }
    return Response.json({ message: "Color Deleted Successfully", success: true, status: 400 });
}

const updateColor = async (req: NextRequest) => {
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
        return Response.json({ message: "Color is Required", success: false, status: 400 });
    };

    const updatedColor = await UpdateColor({ id: id, name: name, value: value });
    if (!updatedColor) {
        return Response.json({ message: "Color is not updated", success: false, status: 404 });
    };

    return Response.json({ message: "Color Updated Successfully", success: true, status: 200 });

}

export { allColors as GET, createColor as POST, removeColor as DELETE, updateColor as PATCH };