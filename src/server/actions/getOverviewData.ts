import prisma from "@/lib/prisma";
const getOverviewData = async () => {

    const orders: any = await prisma.order.findMany({
        where: {
            isPaid: true,
        },
        include: {
            orderItems: {
                include: {
                    product: true,
                }
            },
        },
    });

    let data = [
        { name: "Jan", total: 0 },
        { name: "Feb", total: 0 },
        { name: "Mar", total: 0 },
        { name: "Apr", total: 0 },
        { name: "May", total: 0 },
        { name: "Jun", total: 0 },
        { name: "Jul", total: 0 },
        { name: "Aug", total: 0 },
        { name: "Sep", total: 0 },
        { name: "Oct", total: 0 },
        { name: "Nov", total: 0 },
        { name: "Dec", total: 0 },
    ];
    for (const order of orders) {
        const createdAt = new Date(order.createdAt);
        const month = createdAt.getMonth();
        let totalValue = 0;
        for (const item of order.orderItems) {
            totalValue += Number(item.product.price);
        }
        data[month - 1].total = totalValue;
    }

    return data;
}

export default getOverviewData;