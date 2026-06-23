'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { format } from "date-fns";

import Heading from '@/components/adminComponents/Heading';
import { columns } from './components/columns';
import { DataTable } from '@/components/ui/data-table';
import ApiAlertList from '@/components/ApiAlertList';

const Billboard = () => {
    const [billboards, setBillboards] = useState<any>([]);

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "GET",
            upcomingUrl: `admin/billboard`,
            variant: 'public',
        },
        {
            title: "POST",
            upcomingUrl: `admin/category`,
            variant: 'admin',
        },
        {
            title: 'POST',
            upcomingUrl: 'admin/category/route2',
            variant: 'admin',
        },
        {
            title: 'PATCH',
            upcomingUrl: 'admin/category',
            variant: 'admin',
        },
        {
            title: 'DELETE',
            upcomingUrl: 'category',
            variant: 'admin',
        },
    ]

    useEffect(() => {
        const getBillboards = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/billboard`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            setBillboards(result.billboards);
            return;
        };
        getBillboards();
    }, []);

    interface formattedDataProps {
        id: string;
        name: string;
        createdAt: string;
    }

    let formattedData: formattedDataProps[] | [];
    billboards ?
        formattedData = billboards.map((billboard: any) => {
            return ({
                id: billboard?.id,
                name: billboard?.name,
                createdAt: format(billboard?.createdAt, 'dd-MM-yyyy'),
            })
        })
        :
        formattedData = [{ id: '', name: '', createdAt: '' }];


    return (
        <div className='w-full'>
            <div className='flex flex-row justify-between items-center p-2'>

                <Heading
                    title={`Billboards (${billboards && billboards.length > 0 ? billboards.length : '0'})`}
                    description={`Manage your billboards`}
                />
                <div>
                    <Link href="/admin/billboard/add">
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

export default Billboard