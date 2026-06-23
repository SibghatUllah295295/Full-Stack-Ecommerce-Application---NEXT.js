'use client';
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { IoSearch } from "react-icons/io5";
import { Button } from "./ui/button";

import Title from "./Title";
import useLanguage from "@/hooks/useLanguageModal";

const DisplayCategories = ({ categories }: { categories: any }) => {
    const [search, setSearch] = useState<string>("");
    const [clientCategories, setClientCategories] = useState<any[]>(categories);
    const languageModal: any = useLanguage();

    const handleReset = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/category`, {
                next: { revalidate: 0 },
            });
            const result = await res.json();
            if (!result.success) {
                toast.error(result.message);
            }
            setClientCategories(result.categories);
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    const handleChange = async (e: any) => {
        setSearch(e.target.value);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/category`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name: e.target.value }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error("Category Not Found");
            }
            return setClientCategories(result.categories);
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    return (
        <div className='mb-10 bg-slate-200 p-4 md:p-6'>
            <Title
                title='Categories'
                desc='View our categories'
                aTitle='الفئات'
                aDesc='شوف فئاتنا'
            />
            <div className="flex flex-row gap-2 items-center">
                <div className="flex flex-row gap-2 items-center border border-blue-500 rounded-md p-2 mb-2 w-100">
                    <IoSearch className="text-blue-500 text-3xl" />
                    <input
                        type="text"
                        placeholder={`${languageModal.language ? 'Search Category By Name...' : 'دَوِّر على الفئة بالاسم...'}`}
                        value={search}
                        onChange={handleChange}
                        className="w-full h-10 outline-none"
                    />
                </div>
                <Button
                    onClick={handleReset}
                    className="bg-blue-500 text-font-semibold  text-white text-xl cursor-pointer active:bg-blue-800 hover:bg-blue-400"
                >
                    {languageModal.language ? 'Reset' : 'إعادة ضبط'}
                </Button>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5'>
                {clientCategories.map((category: any, index: any) => (
                    <div
                        key={index}
                        className='bg-white p-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow flex flex-col items-center w-full aspect-square'>
                        <Link href={`/root/categories/${category.id}`} className='w-full h-full flex flex-col items-center'>
                            <div className='relative w-full h-[100%] mb-2 sm:mb-3'>
                                <Image
                                    src={category.imageUrl}
                                    alt={category.name}
                                    fill
                                    unoptimized={true}
                                    priority={true}
                                    className='cover hover:scale-105 transition-all duration-100'
                                />
                            </div>
                            <h2 className='flex font-semibold justify-start sm:text-base md:text-lg text-center p-2 w-full'>
                                {category.name}
                            </h2>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DisplayCategories;