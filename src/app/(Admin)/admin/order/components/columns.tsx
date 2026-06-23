"use client"

import { ColumnDef } from "@tanstack/react-table";

import { Copy, MoreHorizontal, Trash } from "lucide-react";
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button"
import { Edit } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type ColorProps = {
    id: string;
    name: string;
    clientName: string;
    products: string;
    email: string;
    paymentId: string;
    phone: string;
    address: string;
    price: number;
    isPaid: boolean;
    createdAt: string;
}



export const columns: ColumnDef<ColorProps>[] = [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "clientName",
        header: "Client Name",
    },
    {
        accessorKey: "products",
        header: "Products",
    },
    {
        accessorKey: "email",
        header: "Email",
    },
    {
        accessorKey: "paymentId",
        header: "Payment Id",
    },
    {
        accessorKey: "phone",
        header: "Phone",
    },
    {
        accessorKey: "address",
        header: "Address",
    },
    {
        accessorKey: "price",
        header: "Price",
    },
    {
        accessorKey: "isPaid",
        header: "Is Paid",
    }
    ,
    {
        accessorKey: "createdAt",
        header: "Date",
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const data = row.original;
            const router = useRouter();

            const handleDelete = async ({ id }: { id: string }) => {
                try {
                    const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/order`, {
                        method: 'DELETE',
                        body: JSON.stringify({
                            id: id,
                        })
                    });
                    const result = await res.json();
                    if (!res.ok) {
                        toast.error(result?.message);
                    }
                    typeof window !== undefined && window.location.reload ? window.location.reload() : router.push(`/admin/order`);
                    toast.success(result?.message);
                } catch (error) {
                    toast.error("Something went wrong");
                }
            }

            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem
                            className="cursor-pointer"
                            onClick={() => { toast.success("Id Copied Successfully"); return navigator.clipboard.writeText(data.id) }}
                        >
                            <Copy />Copy Id
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleDelete({ id: data?.id })}><Trash />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },

]
