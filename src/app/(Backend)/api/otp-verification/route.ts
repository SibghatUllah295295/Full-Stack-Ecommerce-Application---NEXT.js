import { cookies } from "next/headers";

import { findUser, updateUser } from '../repository/otp-verification.repository';
import { signToken } from "@/server/services/jwtToken";
import { NextRequest } from 'next/server';
const verifyOtp = async (req: NextRequest) => {

  const cookie = cookies();
  const code = await req.json();

  const email = code.email;
  const otp = code.code;
  if (!email) {
    return Response.json({
      message: "Email not found",
      success: false,
      status: 400,
    })
  }

  const user = await findUser({ email: email, secret: otp });
  if (!user) {
    return Response.json({ message: "Kindly SignUp", success: false, status: 400 });
  }


  // const isExpired = user.verifyTokenExpire ? (user.verifyTokenExpire.getTime() < Date.now() ? false : true) : true;

  // if (isExpired) {
  //   return Response.json({ message: "Otp Expired", success: false, status: 400 });
  // }

  if (user) {
    const data = {
      isVerified: true,
    };
    const update = await updateUser({ email: email, data: data });

    if (!update) {
      return Response.json({
        message: "User not verified",
        success: false,
        status: 400,
      })
    }
    const token = signToken(update);

    if (token) {
      (await cookie).set("userToken", token, { maxAge: 86400, httpOnly: true });
    }

    return Response.json(
      {
        token,
        data: update,
        message: "SignUp Succcessfully",
        success: true,
        status: 200,
      },
    );
  } else {
    return Response.json(
      {
        message: "Please enter valid otp",
        success: false,
        status: 400,
      },
    );
  }
};

export { verifyOtp as POST };