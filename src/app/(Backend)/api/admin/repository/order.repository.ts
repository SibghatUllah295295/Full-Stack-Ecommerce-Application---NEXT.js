import prisma from "@/lib/prisma"
import { tree } from "next/dist/build/templates/app-page";
export const allOrders = async () => {
    return await prisma.order.findMany({
        include: {
            orderItems: {
                include: {
                    product: true,
                }
            }
        }
    })
}

export const removeOrder = async ({ id }: { id: string }) => {
    await prisma.order.update({
        where: {
            id: id,
        },
        data: {
            orderItems: {
                deleteMany: {},
            },
        },
    });
    return await prisma.order.delete({
        where: {
            id: id,
        },
    });
}

export const getOrdersForDashboard = async () => {
    return await prisma.order.findMany({
        where: {
            isPaid: true,
        }
    })
}