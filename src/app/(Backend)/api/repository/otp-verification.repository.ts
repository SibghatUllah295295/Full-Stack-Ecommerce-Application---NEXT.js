import prisma from "@/lib/prisma"
export const findUser = async ({ email, secret }: { email: string, secret: string }) => {
    return await prisma.user.findFirst({
        where: {
            email: email,
            verifyToken: secret,
        }
    });
}

export const updateUser = async ({
    email,
    data,
}: {
    email: string;
    data: any;
}) => {
    return await prisma.user.update({
        where: {
            email: email,
        },
        data: data,
    });
};