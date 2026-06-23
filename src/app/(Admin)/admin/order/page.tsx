'use client';
import React, { useState, useEffect } from 'react';
import { format } from "date-fns";
import { DataTable } from '@/components/ui/data-table';

import Heading from '@/components/adminComponents/Heading';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import ApiAlertList from '@/components/ApiAlertList';
import toast from 'react-hot-toast';
import { columns } from './components/columns';

const OrderPage = () => {
    const [orders, setOrders] = useState<any[] | []>([]);
    const [products, setProducts] = useState<string>('');

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "GET",
            upcomingUrl: `admin/order`,
            variant: 'admin',
        },
        {
            title: 'DELETE',
            upcomingUrl: 'admin/order',
            variant: 'admin',
        },
    ]
    const getOrderProducts = ({ order }: { order: any }) => {
        const products = order?.orderItems.map((item: any) => `${item.product.name} (${item.quantity})`);
        return products.join(', ');
    }
    const formattedData: {
        id: string,
        name: string,
        clientName: string,
        products: string,
        email: string,
        paymentId: string,
        phone: string,
        address: string,
        price?: number,
        isPaid?: boolean,
        createdAt: string
    }[] |
        { id: '', name: '', clientName: '', products: '', email: '', paymentId: '', address: '', createdAt: '' }[] =
        orders && orders.length > 0 ?
            orders.map((order: any, index: any) => {
                return ({
                    id: order?.id,
                    name: `Order ${index}`,
                    clientName: order?.name,
                    products: getOrderProducts({ order: order }),
                    email: order?.email,
                    paymentId: order?.paymentId,
                    phone: order?.phone,
                    address: order?.address,
                    price: order?.price,
                    isPaid: order?.isPaid,
                    createdAt: format(order?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [];

    useEffect(() => {
        const getOrders = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/order`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                toast.error(result.message);
            };
            setOrders(result.orders);
            // const productsArray = result.orders.orderItems.map((item: any, index: any) => {
            //     return item.product.name;
            // });
            // const products = productsArray.join(', ');
            // setProducts(products);
        };
        getOrders();
    }, [])

    return (
        <div className="p-4 w-[60vw]">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Orders (${orders ? orders.length : '0'})`} description="Manage your orders" />

            </div>
            <div className="mt-8">
                <DataTable columns={columns} data={formattedData} />
            </div>
            <div>
                <ApiAlertList dataArray={dataArray} />
            </div>
        </div>
    )
}

export default OrderPage;