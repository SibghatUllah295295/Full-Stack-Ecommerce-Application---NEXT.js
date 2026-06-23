import prisma from "@/lib/prisma";

export const allProducts = async () => {
    return await prisma.product.findMany({
        include: {
            provider: true,
            // ... other relations
        },
    });
}

export const getProductById = async ({ id }: { id: string }) => {
    return await Promise.all([
        prisma.product.findUnique({
            where: {
                id: id,
            },
            include: {
                images: true,
                category: true,
                provider: true,
                color: true,
                size: true,
            }
        }),
        prisma.category.findMany(),
        prisma.provider.findMany(),
        prisma.color.findMany(),
        prisma.size.findMany(),
    ])
}

export const createProduct = async ({
    Images,
    name,
    description,
    discount,
    price,
    isFeatured,
    isArchived,
    categoryId,
    providerId,
    colorId,
    sizeId,
}: {
    Images: string[],
    name: string,
    description: string,
    discount: string,
    price: string,
    isFeatured: string,
    isArchived: string,
    categoryId: string,
    providerId: string,
    colorId: string,
    sizeId: string,
}) => {
    return await prisma.product.create({
        data: {
            name: name,
            description: description,
            discount: Number(discount),
            price: Number(price),
            isFeatured: isFeatured === 'true' ? true : false,
            isArchived: isArchived === 'true' ? true : false,
            categoryId: categoryId,
            providerId: providerId,
            colorId: colorId,
            sizeId: sizeId,
            images: {
                createMany: {
                    data: [...Images.map((image: string) => {
                        return { url: image }
                    })]
                }
            }
        },

    });
}

export const editProduct = async ({
    id,
    Images,
    name,
    description,
    discount,
    price,
    isFeatured,
    isArchived,
    categoryId,
    providerId,
    colorId,
    sizeId,
}: {
    id: string,
    Images: string[],
    name: string,
    description: string,
    discount: number,
    price: number,
    isFeatured: boolean,
    isArchived: boolean,
    categoryId: string,
    providerId: string,
    colorId: string,
    sizeId: string,
}) => {
    await prisma.product.update({
        where: {
            id: id,
        },
        data: {
            name: name,
            description: description,
            discount: Number(discount),
            price: Number(price),
            isFeatured: isFeatured,
            isArchived: isArchived,
            categoryId: categoryId,
            providerId: providerId,
            colorId: colorId,
            sizeId: sizeId,
            images: {
                deleteMany: {},
            },
        },
    });

    return await prisma.product.update({
        where: {
            id: id,
        },
        data: {
            images: {
                createMany: {
                    data: [...Images.map((image: string) => {
                        return { url: image };
                    })],
                },
            },
        },
    });

}

export const AllData = async () => {
    return await Promise.all([
        prisma.category.findMany(),
        prisma.provider.findMany(),
        prisma.color.findMany(),
        prisma.size.findMany(),
    ]);
}

export const removeProduct = async ({ id }: { id: string }) => {
    return await prisma.product.delete({
        where: {
            id: id,
        },
    });
}

export const getStockProducts = async () => {
    return await prisma.product.findMany();
}