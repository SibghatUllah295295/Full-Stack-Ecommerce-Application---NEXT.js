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
        upcomingUrl: `admin/provider`,
        variant: 'admin',
    },
    {
        title: "POST",
        upcomingUrl: `admin/provider`,
        variant: 'admin',
    },
    {
        title: 'PATCH',
        upcomingUrl: 'admin/provider',
        variant: 'admin',
    },
    {
        title: 'DELETE',
        upcomingUrl: 'admin/provider',
        variant: 'admin',
    },
    {
        title: 'POST',
        upcomingUrl: 'admin/provider/route2',
        variant: 'admin',
    },
]

const ProviderPage = () => {
    const [providers, setProviders] = useState<any[]>([]);

    useEffect(() => {
        const getProviders = async () => {

            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/provider`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                toast.error(result?.message);
            }

            setProviders(result.providers);
        }
        getProviders();
    }, []);

    const formattedData: { id: string, name: string, companyName: string, email: string, phone: string, createdAt: string }[] |
        { id: "", name: "", companyName: "", email: "", phone: "", createdAt: "" }[] =
        providers ?
            providers.map((provider: any) => {
                return ({
                    id: provider?.id,
                    name: provider?.name,
                    companyName: provider?.companyName,
                    email: provider?.email,
                    phone: provider?.phone,
                    createdAt: format(provider?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [{ id: "", name: "", companyName: "", email: "", phone: "", createdAt: "" }];

    return (
        <div className="p-4 w-full">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Providers (${providers.length})`} description="Manage your providers" />
                <Link href={`/admin/provider/add`}>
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

export default ProviderPage;