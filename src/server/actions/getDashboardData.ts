import { getOrdersForDashboard } from "@/app/(Backend)/api/admin/repository/order.repository";
import { cookies } from "next/headers";
import { verifyToken } from "../services/jwtToken";
import { getStockProducts } from "@/app/(Backend)/api/admin/repository/product.repository";

const getDashboardData = async () => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return Response.json({ isAuthorized: false, success: false, status: 400 });
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return Response.json({ message: "Unauthorized", success: false, status: 400 });
    }
    const orders = await getOrdersForDashboard();
    const products = await getStockProducts();
    const sales = orders.length
    let totalRevenue = 0;
    orders.forEach((order: any) => { totalRevenue += order.price });
    const stockProducts = products.length;

    return {
        totalRevenue,
        sales,
        stockProducts,
    };
}

export default getDashboardData;