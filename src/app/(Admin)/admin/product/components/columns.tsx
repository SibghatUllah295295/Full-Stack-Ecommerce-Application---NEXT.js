"use client"

import { ColumnDef } from "@tanstack/react-table";

import { Copy, MoreHorizontal, Trash } from "lucide-react";
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Link from "next/link";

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
export type BillboardProps = {
    id: string;
    name: string;
    description: string;
    provider: string;
    discount: number;
    price: number;
    isFeatured: boolean;
    isArchived: boolean;
    createdAt: string;
}



export const columns: ColumnDef<BillboardProps>[] = [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "description",
        header: "Description",
    },
    {
        accessorKey: "provider",
        header: "Provider",
    },
    {
        accessorKey: "discount",
        header: "Discount",
    },
    {
        accessorKey: "price",
        header: "Price",
    },
    {
        accessorKey: "isFeatured",
        header: "Is Featured",
    },
    {
        accessorKey: "isArchived",
        header: "Is Archived"
    }
    ,
    {
        accessorKey: "createdAt",
        header: "Date",
    },
    {
        id: "actions",
        cell: ({ row }) => {
            const data = row.original

            const router = useRouter();


            const handleDelete = async ({ id }: { id: string }) => {
                try {
                    const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/product`, {
                        method: 'DELETE',
                        body: JSON.stringify({
                            id: id,
                        })
                    });
                    const result = await res.json();
                    if (!result.success) {
                        return toast.error(result?.message);
                    }
                    typeof window !== undefined && window.location.reload ? window.location.reload() : router.push(`/admin/product`);
                    toast.success(result?.message);
                } catch (error) {
                    return toast.error("Something went wrong");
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
                        <DropdownMenuItem className="cursor-pointer"><Link href={`/admin/product/${data?.id}`}><Edit />Update</Link></DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleDelete({ id: data?.id })}><Trash />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },

]
