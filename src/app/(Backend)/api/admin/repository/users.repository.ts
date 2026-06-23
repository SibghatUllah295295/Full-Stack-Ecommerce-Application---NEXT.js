import prisma from "@/lib/prisma"
export const allUsers = async () => {
    return await prisma.user.findMany();
}

export const removeUser = async ({ id }: { id: string }) => {
    return await prisma.user.delete({
        where: {
            id: id.toString(),
        }
    })
};

export const getUserById = async ({ id }: { id: string }) => {
    return await prisma.user.findUnique({
        where: {
            id: id,
        },
    });
}

export const editUser = async ({ id, name, email, isVerified, isAdmin }: { id: string, name: string, email: string, isVerified: string, isAdmin: string }) => {
    return await prisma.user.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            email: email,
            isVerified: isVerified == "true" ? true : false,
            isAdmin: isAdmin == "true" ? true : false,
        }
    })
};