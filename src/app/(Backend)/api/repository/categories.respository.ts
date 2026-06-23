import prisma from "@/lib/prisma"
export const getAllCategories = async () => {
    return await prisma.category.findMany();
}

export const getCategoryById = async ({ id }: { id: string }) => {
    return await prisma.category.findUnique({
        where: {
            id: id,
        },
        include: {
            billboard: true,
        },
    });
}

export const getAllData = async ({ id }: { id: string }) => {
    return await Promise.all(
        [prisma.category.findUnique({
            where: {
                id: id,
            },
            include: {
                billboard: true,
            },
        }),
        prisma.product.findMany({
            where: {
                categoryId: id,
                isArchived: false,
            },
            include: {
                images: true,
                color: true,
            }
        }),
        ]);
}

export const getCategoryByName = async ({ name }: { name: string }) => {
    return await prisma.category.findMany({
        where: {
            OR: [
                {
                    name: {
                        contains: name,
                        mode: "insensitive",
                    },
                },
                {
                    name: {
                        startsWith: name,
                        mode: "insensitive",
                    },
                },
            ],
        },
    });
}