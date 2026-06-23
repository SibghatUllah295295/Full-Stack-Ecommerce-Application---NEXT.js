import prisma from "@/lib/prisma"
export const createBillboard = async ({ fileUrl, name }: { fileUrl: string, name: string }) => {
    return await prisma.billboard.create({
        data: {
            imageUrl: fileUrl,
            name: name,
        },
    });
}

export const allBillboards = async () => {
    return await prisma.billboard.findMany();
}

export const deleteBillboardById = async ({ id }: { id: string }) => {
    return await prisma.billboard.delete({
        where: {
            id: id,
        },
    });
}

export const findBillboardById = async ({ id }: { id: string }) => {
    return await prisma.billboard.findUnique({
        where: {
            id: id,
        },
    });
}

export const updateBillboardById = async ({ id, fileUrl, name }: { id: string, fileUrl: string, name: string }) => {
    return await prisma.billboard.update({
        where: {
            id: id,
        },
        data: {
            imageUrl: fileUrl,
            name: name,
        }
    })
}