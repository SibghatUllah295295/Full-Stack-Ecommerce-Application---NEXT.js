import bcryptjs from 'bcryptjs';
import { NextRequest, NextResponse } from 'next/server';

import sendMail from '@/utils/mail';
import { findUserByEmail, registerUser } from '../repository/signup.repository';
import { generateCode } from '@/utils/helper';

const signup = async (req: NextRequest) => {
    const data = await req.json();
    const { name, email, password } = data;

    try {
        const existingUser = await findUserByEmail({ email: email });
        if (existingUser) {
            return Response.json({ message: "User Already Exists", success: false, status: 400 })
        }

        const hashedPass = await bcryptjs.hash(password, 10);
        const otpCode = generateCode();
        const newUser: any = await registerUser({ name, email, password: hashedPass, otpCode });
        const sentEmail = await sendMail(
            newUser.email,
            newUser.name,
            "otp-verification",
            newUser.verifyToken,
        );
        return Response.json({ message: "Email Sended successfully", success: true, status: 200 });

    } catch (error: any) {
        return Response.json({ error: "Internal Server Error", status: 500 });
    }
}

export { signup as POST };