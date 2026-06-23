import prisma from "@/lib/prisma";

export const findUserByEmail = async ({ email }: { email: string }) => {
    return await prisma.user.findUnique({
        where: {
            email: email,
        }
    });
}

export const registerUser = async ({ name, email, password, otpCode }: { name: string, email: string, password: string, otpCode: any }) => {

    return await prisma.user.create({
        data: {
            name: name,
            email: email,
            password: password,
            verifyToken: otpCode.toString(),
            verifyTokenExpire: new Date(Date.now() + 5 * 60 * 1000),
        }
    })
}