'use client'
import Link from "next/link";

import { Button } from "@/components/ui/button";
import Heading from "@/components/adminComponents/Heading";
import toast from 'react-hot-toast';
import { format } from "date-fns";

import ApiAlertList from "@/components/ApiAlertList";
import { useEffect, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { columns } from './components/columns';
const SizePage = () => {
    const [sizes, setSizes] = useState<any[]>([]);

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "GET",
            upcomingUrl: `admin/size`,
            variant: 'public',
        },
        {
            title: "GET",
            upcomingUrl: "admin/size",
            variant: "public",
        }
        ,
        {
            title: "POST",
            upcomingUrl: `admin/size`,
            variant: 'admin',
        },
        {
            title: 'PATCH',
            upcomingUrl: 'admin/size',
            variant: 'admin',
        },
        {
            title: 'DELETE',
            upcomingUrl: 'admin/size',
            variant: 'admin',
        },
    ]

    useEffect(() => {
        const getSizes = async () => {

            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/size`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                return;
            }
            setSizes(result?.sizes);
        }
        getSizes();

    }, []);

    const formattedData: { id: string, name: string, value: string, createdAt: string }[] |
        { id: '', name: '', value: '', createdAt: '' }[] =
        sizes && sizes.length > 0 ?
            sizes.map((size: any) => {
                return ({
                    id: size?.id,
                    name: size?.name,
                    value: size?.value,
                    createdAt: format(size?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [];
    return (
        <div className="p-4 w-full">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Sizes (${sizes ? sizes.length : '0'})`} description="Manage your sizes" />
                <Link href={`/admin/size/add`}>
                    <Button className="bg-blue-500">
                        Add new
                    </Button>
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

export default SizePage;