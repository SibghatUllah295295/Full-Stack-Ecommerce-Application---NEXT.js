import prisma from "@/lib/prisma"
export const createNewSize = async ({ name, value }: { name: string, value: string }) => {
    return await prisma.size.create({
        data: {
            name: name,
            value: value,
        }
    })
}

export const getAllSizes = async () => {
    return await prisma.size.findMany();
}

export const getSizeById = async ({ id }: { id: string }) => {
    return await prisma.size.findUnique({
        where: {
            id: id,
        },
    });
}

export const updateSizeById = async ({ id, name, value }: { id: string, name: string, value: string }) => {
    return await prisma.size.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            value: value,
        },
    });
}

export const removeSize = async ({ id }: { id: string }) => {
    return await prisma.size.delete({
        where: {
            id: id,
        },
    });
}