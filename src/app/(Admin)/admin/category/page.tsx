'use client'
import Link from "next/link";

import Heading from "@/components/adminComponents/Heading";
import toast from 'react-hot-toast';
import { format } from "date-fns";

import { useEffect, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { columns } from './components/columns';
import ApiAlertList from "@/components/ApiAlertList";

const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
    {
        title: "GET",
        upcomingUrl: `admin/category`,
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

const BillboardsPage = () => {
    const [categories, setCategories] = useState<any[]>([]);

    useEffect(() => {
        const getCategories = async () => {

            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/category`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result?.message);
            }

            setCategories(result?.categories);
        }
        getCategories();
    }, []);

    const formattedData: { id: string, name: string, billboard: string, createdAt: string }[] |
        { id: '', name: '', billboard: '', createdAt: '' }[] =
        categories ?
            categories.map((category: any) => {
                const billboardName = category?.billboard?.name;
                return ({
                    id: category?.id,
                    name: category?.name,
                    billboard: billboardName,
                    createdAt: format(category?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [{ id: '', name: '', billboard: '', createdAt: '' }];

    return (
        <div className="p-4 w-full">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Categories (${categories.length})`} description="Manage your categories" />
                <Link href={`/admin/category/add`}>
                    <button className="bg-blue-500 p-2 border border-transparent rounded-md text-white hover:bg-blue-400 active:bg-blue-800 cursor-pointer">
                        Add new
                    </button>
                </Link>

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

export default BillboardsPage;