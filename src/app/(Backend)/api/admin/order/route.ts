import { NextRequest } from "next/server";
import { allOrders, removeOrder } from "../repository/order.repository";

import { cookies } from "next/headers";
import { verifyToken } from "@/server/services/jwtToken";
const getAllOrders = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const orders = await allOrders();
    if (!orders) {
        return Response.json({ message: "Orders Not Found", success: true, status: 404 });
    }
    return Response.json({ orders, success: true, status: 200 });
};

const deleteOrder = async (req: NextRequest) => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const body = req.json();
    const { id } = await body;
    if (!id) {
        return Response.json({ message: "Id Is Required", success: false, status: 400 });
    }
    const deletedOrder = await removeOrder({ id: id });
    if (!deletedOrder) {
        return Response.json({ message: "Order Not Found", success: false, status: 404 });
    }
    return Response.json({ message: "Order Deleted Successfully", success: true, status: 200 });
}

export { getAllOrders as GET, deleteOrder as DELETE };