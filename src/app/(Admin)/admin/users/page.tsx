'use client'
import Link from "next/link";

import { Button } from "@/components/ui/button";
import Heading from "@/components/adminComponents/Heading";
import { format } from "date-fns";

import ApiAlertList from "@/components/ApiAlertList";
import { useEffect, useState } from "react";
import { DataTable } from "@/components/ui/data-table";
import { columns } from './components/column';
const SizePage = () => {
    const [users, setUsers] = useState<any[]>([]);

    const dataArray: { title: string, upcomingUrl: string, variant: "public" | "admin" }[] = [
        {
            title: "PATCH",
            upcomingUrl: `admin/users`,
            variant: 'public',
        },
        {
            title: "GET",
            upcomingUrl: "admin/users",
            variant: "admin",
        }
        ,
        {
            title: "DELETE",
            upcomingUrl: `admin/users`,
            variant: 'admin',
        },
        {
            title: 'POST',
            upcomingUrl: 'admin/users',
            variant: 'admin',
        },
    ]

    useEffect(() => {
        const getUsers = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/users`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                return;
            }
            setUsers(result?.users);
        }
        getUsers();

    }, []);

    const formattedData: { id: string, name: string, email: string, isVerified: string, isAdmin: string, createdAt: string }[] |
        { id: '', name: '', email: '', isVerified: '', isAdmin: '' }[] =
        users && users.length > 0 ?
            users.map((user: any) => {
                return ({
                    id: user?.id,
                    name: user?.name,
                    email: user?.email,
                    isVerified: user?.isVerified,
                    isAdmin: user?.isAdmin,
                    createdAt: format(user?.createdAt, 'dd-MM-yyyy'),
                })
            })
            :
            [];
    return (
        <div className="p-4 w-full mb-13">
            <div className="flex flex-row justify-between items-center mb-4">
                <Heading title={`Users (${users ? users.length : '0'})`} description="Manage your users" />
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