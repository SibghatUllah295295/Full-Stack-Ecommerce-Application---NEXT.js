import prisma from "@/lib/prisma";
import { string } from "zod";

export const getProductByIdWithAllRelations = async ({ productId }: { productId: string }) => {
    return await prisma.product.findUnique({
        where: {
            id: productId,
        },
        include: {
            category: true,
            color: true,
            size: true,
            images: true,
        }
    })
}

export const getSearchedProducts = async ({ name }: { name: string }) => {
    return await prisma.product.findMany({
        where: {
            isArchived: false,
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
        include: {
            images: true,
            color: true,
        }
    });
}

export const getFeaturedProducts = async () => {
    return await prisma.product.findMany({
        where: {
            isFeatured: true,
            isArchived: false,
        },
        select: {
            id: true,
            name: true,
            discount: true,
            price: true,
            images: true,
            color: true,
        }
    });
}

export const getRelatedProducts = async ({ id, categoryId }: { id: string, categoryId: string }) => {
    return await prisma.product.findMany({
        where: {
            id: {
                not: id,
            },
            categoryId: categoryId,
        },
        take: 4,
        include: {
            images: true,
            color: true,
        },
        orderBy: {
            name: "asc",
        },
    });
}

export const getProductForCategory = async ({ categoryId, name }: { categoryId: string, name: string }) => {
    return await prisma.product.findMany({
        where: {
            isArchived: false,
            OR: [
                {
                    categoryId: categoryId,
                    name: {
                        contains: name,
                        mode: "insensitive",
                    }
                },
                {
                    categoryId: categoryId,
                    name: {
                        startsWith: name,
                        mode: "insensitive",
                    },
                },
            ],
        },
        include: {
            images: true,
            color: true,
        }
    });
}

export const getProductOfThisCategory = async ({ categoryId }: { categoryId: string }) => {
    return await prisma.product.findMany({
        where: {
            categoryId: categoryId,
            isArchived: false,
        },
        include: {
            images: true,
            color: true,
        }
    });
}

export const getSortedProducts = async ({ categoryId, format }: { categoryId: string, format: string }) => {
    if (format === 'lth') {
        return await prisma.product.findMany({
            where: {
                categoryId: categoryId,
            },
            orderBy: {
                price: 'asc',
            },
            include: {
                images: true,
                color: true,
            }
        })
    }

    if (format === 'htl') {
        return await prisma.product.findMany({
            where: {
                categoryId: categoryId,
            },
            orderBy: {
                price: 'desc',
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (format === 'atz') {
        return await prisma.product.findMany({
            where: {
                categoryId: categoryId,
            },
            orderBy: {
                name: 'asc',
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (format === 'zta') {
        return prisma.product.findMany({
            where: {
                categoryId: categoryId,
            },
            orderBy: {
                name: 'desc',
            },
            include: {
                images: true,
                color: true,
            }
        });
    };

}

export const getPageProductsWithoutFields = async ({ skip, take }: { skip: number, take: number }) => {
    return await prisma.product.findMany({
        skip: skip,
        take: take,
        include: {
            images: true,
            color: true,
        },
        orderBy: {
            name: "asc",
        },
    });
}

export const getPageProductsWithSearch = async ({ skip, take, search }: { skip: number, take: number, search: string }) => {
    return await prisma.product.findMany({
        skip: skip,
        take: take,
        where: {
            OR: [
                {
                    name: {
                        contains: search,
                        mode: "insensitive",
                    },
                },
                {
                    name: {
                        startsWith: search,
                        mode: "insensitive",
                    },
                },
            ],
        },
        include: {
            images: true,
            color: true,
        }
    });
}

export const getAllProducts = async () => {
    return await prisma.product.findMany();
}
export const getPageProductsWithSort = async ({ skip, take, sortValue }: { skip: number, take: number, sortValue: string }) => {
    if (sortValue === 'lth') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            orderBy: {
                price: "asc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'htl') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            orderBy: {
                price: "desc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'atz') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            orderBy: {
                name: "asc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'zta') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            orderBy: {
                name: "desc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }
}

export const getPageProductsWithBoth = async ({ skip, take, search, sortValue }: { skip: number, take: number, search: string, sortValue: string }) => {

    if (sortValue === 'lth') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        name: {
                            startsWith: search,
                            mode: "insensitive",
                        },
                    },
                ],
            },
            orderBy: {
                price: 'asc',
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'htl') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        name: {
                            startsWith: search,
                            mode: "insensitive",
                        },
                    },
                ],
            },
            orderBy: {
                price: "desc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'atz') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        name: {
                            startsWith: search,
                            mode: "insensitive",
                        },
                    },
                ],
            },
            orderBy: {
                name: "asc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }

    if (sortValue === 'zta') {
        return await prisma.product.findMany({
            skip: skip,
            take: take,
            where: {
                OR: [
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                    {
                        name: {
                            contains: search,
                            mode: "insensitive",
                        },
                    },
                ],
            },
            orderBy: {
                name: "desc",
            },
            include: {
                images: true,
                color: true,
            }
        });
    }
}