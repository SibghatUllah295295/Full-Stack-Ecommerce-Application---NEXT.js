import prisma from "@/lib/prisma"

export const findUserByEmail = async ({ email }: { email: string }) => {
    return await prisma.user.findUnique({
        where: {
            email: email,
        }
    })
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