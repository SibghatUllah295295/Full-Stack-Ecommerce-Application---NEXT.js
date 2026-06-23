"use client"

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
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
} from "@/components/ui/dropdown-menu";

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type ColorProps = {
    id: string;
    name: string;
    value: string;
    createdAt: string;
}



export const columns: ColumnDef<ColorProps>[] = [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "value",
        header: "Value",
        cell: ({ row }) => {
            const data = row.original;
            return (
                <div className="flex flex-row gap-1 justify-start items-center">
                    {/* <div className={`bg-[${data.value}] w-8 h-8 border border-black rounded-full`}></div> */}
                    <p>{data.value}</p>
                </div>
            )
        }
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
                    const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/color`, {
                        method: 'DELETE',
                        body: JSON.stringify({
                            id: id,
                        })
                    });
                    const result = await res.json();
                    if (!result.success) {
                        return toast.error(result?.message);
                    }
                    typeof window !== undefined && window.location.reload ? window.location.reload() : router.push(`/admin/color`);
                    return toast.success(result?.message);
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
                        <DropdownMenuItem className="cursor-pointer"><Link href={`/admin/color/${data?.id}`}><Edit />Update</Link></DropdownMenuItem>
                        <DropdownMenuItem className="cursor-pointer" onClick={() => handleDelete({ id: data?.id })}><Trash />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            )
        },
    },

]
