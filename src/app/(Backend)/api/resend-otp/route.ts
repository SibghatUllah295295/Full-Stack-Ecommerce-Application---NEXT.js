
import sendMail from '@/utils/mail';
import { generateCode } from "@/utils/helper";
import { findUserByEmail, updateUser } from '../repository/user.repository';
import { NextRequest, NextResponse } from 'next/server';

const resendOtp = async (req: NextRequest) => {
  const body = await req.json();
  const email = body;
  const otpCode = generateCode();
  const updateOtp = otpCode.toString();
  const user = await findUserByEmail({ email: email });
  if (!user) {
    return Response.json(
      {
        message: "User Not Found",
        success: false,
      },
      { status: 400 }
    );
  }

  const data = {
    verifyToken: updateOtp,
  };
  const update = await updateUser({ email: email, data: data });
  if (update) {
    try {
      const sentEmail = await sendMail(
        update.email,
        update.name,
        "otp-verification",
        update.verifyToken,
      );
      return Response.json(
        {
          message: "OTP sent successfully",
          success: true,
        },
        { status: 200 }
      );
    } catch (error) {
      return Response.json(
        {
          message: "Failed to send mail",
          success: false,
        },
        { status: 505 }
      );
    }
  }
};

export { resendOtp as POST };