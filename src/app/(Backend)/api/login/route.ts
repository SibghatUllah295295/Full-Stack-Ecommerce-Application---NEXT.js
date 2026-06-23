import { NextRequest, NextResponse } from "next/server";
import bcryptjs from 'bcryptjs';

import { signToken } from "@/server/services/jwtToken";
import { cookies } from "next/headers";

import { findUserByEmail } from "../repository/user.repository";
const login = async (req: NextRequest) => {

    try {
        const data = req.json();
        const cookie = await cookies();
        const { email, password } = await data;
        if (!email) {
            return Response.json({ message: "Email is required", success: false, status: 400 });
        }
        if (!password) {
            return Response.json({ message: "Password is required", success: false, status: 400 });
        }
        const user = await findUserByEmail({ email: email });
        if (!user) {
            return Response.json({ message: "User Not Found", success: false, status: 400 });
        }

        const comparedPassword = await bcryptjs.compare(password, user.password);
        if (!comparedPassword) {
            return Response.json({ message: "Incorrect Password", success: false, status: 400 });
        }

        if (!user.isVerified) {
            return Response.json({ message: "Email is not Verified", success: false, status: 400 });
        }
        const token = signToken(user);

        if (token) {
            (await cookie).set("userToken", token, { maxAge: 86400, httpOnly: true });
        }

        return Response.json({ message: "Loged In successfully", success: true, status: 200 });

    } catch (error) {
        return Response.json({ message: "Internal Server Error", success: false, status: 505 });
    }

}

export { login as POST };