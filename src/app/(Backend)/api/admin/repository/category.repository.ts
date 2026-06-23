import prisma from "@/lib/prisma"

export const getAllCategories = async () => {
    return await prisma.category.findMany({
        include: {
            billboard: true,
        }
    });
}

export const getCategoryById = async ({ id }: { id: string }) => {
    return await prisma.category.findUnique({
        where: {
            id: id,
        },
    });
}

export const createCategory = async ({ imageUrl, name, billboardId }: { imageUrl: string, name: string, billboardId: string }) => {
    return await prisma.category.create({
        data: {
            imageUrl: imageUrl,
            name: name,
            billboardId: billboardId,
        }
    })
}

export const updateCategory = async ({ id, imageUrl, name, billboardId }: { id: string, imageUrl: string, name: string, billboardId: string }) => {
    return await prisma.category.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            imageUrl: imageUrl,
            billboardId: billboardId,
        }
    })
}

export const deleteCategoryById = async ({ id }: { id: string }) => {
    return await prisma.category.delete({
        where: {
            id: id,
        },
    });
}
