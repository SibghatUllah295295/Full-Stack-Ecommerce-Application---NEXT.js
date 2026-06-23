import { cookies } from "next/headers";
import { verifyToken } from "../services/jwtToken";
export const verifyAdmin = async () => {
    const cookie = await cookies();
    const token = cookie.get("userToken");
    if (!token) {
        return false
    }
    const decodedToken: any = verifyToken(token?.value);
    if (!decodedToken.isAdmin) {
        return false;
    }
    return true;
}