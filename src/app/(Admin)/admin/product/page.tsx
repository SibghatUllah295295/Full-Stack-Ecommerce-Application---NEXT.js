'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { format } from "date-fns";

import Heading from '@/components/adminComponents/Heading';
import { columns } from './components/columns';
import { DataTable } from '@/components/ui/data-table';
import ApiAlertList from '@/components/ApiAlertList';

const ProductPage = () => {
    const [products, setProducts] = useState<any>([]);

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "GET",
            upcomingUrl: `admin/product`,
            variant: 'admin',
        },
        {
            title: "POST",
            upcomingUrl: `admin/product`,
            variant: 'admin',
        },
        {
            title: 'PATCH',
            upcomingUrl: 'admin/product',
            variant: 'admin',
        },
        {
            title: 'DELETE',
            upcomingUrl: 'admin/product',
            variant: 'admin',
        },
        {
            title: 'GET',
            upcomingUrl: "admin/product/route2",
            variant: "admin",
        }
        ,
        {
            title: 'POST',
            upcomingUrl: 'admin/product/route2',
            variant: 'admin',
        },
    ]

    useEffect(() => {
        const getProducts = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/product/route2`, {
                    next: { revalidate: 0 },
                });
                const result = await res.json();
                if (!result.success) {
                    return;
                };
                setProducts(result.products);
                return;
            } catch (error) {
                toast.error("Something Went Wrong");
            }
        };
        getProducts();
    }, []);

    interface formattedDataProps {
        id: string;
        name: string;
        description: string;
        provider: string;
        discount?: number;
        price?: number;
        isFeatured?: boolean,
        isArchived?: boolean,
        createdAt: string,
    }

    let formattedData: formattedDataProps[] | [];
    products ?
        formattedData = products.map((product: any) => {
            return ({
                id: product?.id,
                name: product?.name,
                description: product?.description,
                provider: product?.provider?.name ? product?.provider?.name : "No Provider",
                discount: product?.discount,
                price: product?.price,
                isFeatured: product?.isFeatured,
                isArchived: product?.isArchived,
                createdAt: format(product?.createdAt, 'dd-MM-yyyy'),
            })
        })
        :
        formattedData = [{ id: '', name: '', description: '', provider: "", createdAt: '' }];


    return (
        <div className='w-full'>
            <div className='flex flex-row justify-between items-center p-2'>

                <Heading
                    title={`Products (${products && products.length > 0 ? products.length : '0'})`}
                    description={`Manage your products`}
                />
                <div>
                    <Link href="/admin/product/add">
                        <button className='bg-blue-500 p-2 text-white border border-transparent rounded-md'>
                            Add New
                        </button>
                    </Link>
                </div>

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

export default ProductPage;