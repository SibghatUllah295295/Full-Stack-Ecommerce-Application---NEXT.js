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
const ColorPage = () => {
    const [colors, setColors] = useState<any[]>([]);

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "GET",
            upcomingUrl: `admin/color`,
            variant: 'public',
        },
        {
            title: "POST",
            upcomingUrl: `admin/color`,
            variant: 'admin',
        },
        {
            title: 'PATCH',
            upcomingUrl: 'admin/color',
            variant: 'admin',
        },
        {
            title: 'DELETE',
            upcomingUrl: 'admin/color',
            variant: 'admin',
        },
    ]

    useEffect(() => {
        const getColors = async () => {

            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/color`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result?.message);
            }
            setColors(result?.colors);
        }
        getColors();

    }, []);

    const formattedData: { id: string, name: string, value: string, createdAt: string }[] |
        { id: '', name: '', value: '', createdAt: '' }[] =
        colors && colors.length > 0 ?
            colors.map((color: any) => {
                return ({
                    id: color?.id,
                    name: color?.name,
                    value: color?.value,
                    createdAt: format(color?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [];
    return (
        <div className="p-4 w-full">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Colors (${colors ? colors.length : '0'})`} description="Manage your colors" />
                <Link href={`/admin/color/add`}>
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

export default ColorPage;