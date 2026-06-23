import { NextRequest } from "next/server";
import { cookies } from "next/headers";

const logout = async (req: NextRequest) => {
    const cookieStore = cookies();
    const userToken = (await cookieStore).get('userToken');
    if (!userToken) {
        return Response.json({ message: "You are not Logged In", success: false, status: 400 });
    }
    (await cookieStore).delete('userToken');
    return Response.json({ message: "Logout Successfully", success: true, status: 200 });
}

export { logout as GET };