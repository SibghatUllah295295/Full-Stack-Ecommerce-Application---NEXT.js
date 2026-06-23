import { NextRequest, NextResponse } from "next/server";
import { allUsers, editUser, getUserById, removeUser } from "../repository/users.repository";
import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
const getAllUsers = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const users: any = await allUsers();
    if (!users) {
        return Response.json({ message: "Users not found", success: false, status: 400 });
    }
    return Response.json({ users, success: true, status: 200 });
}

const deleteUser = async (req: NextRequest) => {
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
    }
    const deletedUser = await removeUser({ id: id });
    if (!deletedUser) {
        return Response.json({ message: "User is not delted", success: false, status: 400 });
    };
    return Response.json({ message: "User deleted Successfully", success: true, status: 200 });
}

const getUser = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    const { id } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    const user = await getUserById({ id: id });
    if (!user) {
        return Response.json({ message: "User not found", success: false, status: 404 });
    }
    return Response.json({ user, success: true, status: 200 });
}

const updateUser = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = await req.json();
    const { id, name, email, isVerified, isAdmin } = body;
    if (!id) {
        return Response.json({ message: "Id is required", success: false, status: 400 });
    }
    if (!name) {
        return Response.json({ message: "Name is required", success: false, status: 400 });
    }
    if (!email) {
        return Response.json({ message: "Email is required", success: false, status: 400 });
    }
    if (!isVerified) {
        return Response.json({ message: "Is isVerified is required", success: false, status: 400 });
    }
    if (!isAdmin) {
        return Response.json({ message: "Is Admin is required", success: false, status: 400 });
    }
    const updatedUser = editUser({ id, name, email, isVerified, isAdmin });
    if (!updatedUser) {
        return Response.json({ message: "User is not updated", success: false, status: 400 });
    };
    return Response.json({ message: "User Updated Successfully", success: true, status: 200 });
}

export { getAllUsers as GET, deleteUser as DELETE, getUser as PATCH, updateUser as POST };