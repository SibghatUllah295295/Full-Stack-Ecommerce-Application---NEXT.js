'use client';
import React, { useState } from 'react';

import toast from 'react-hot-toast';
import { IoSearch } from 'react-icons/io5';

import DisplayProducts from '@/components/DisplayProducts';
import useLanguage from '@/hooks/useLanguageModal';

const SearchPage = () => {

    const [products, setProducts] = useState<any[]>([]);
    const [search, setSearch] = useState<string>("");
    const [isLoading, setIsLoading] = useState(false);
    const languageModal: any = useLanguage();
    const handleReset = async () => {
        try {
            setProducts([]);
            setSearch('');
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    const handleChange = async (e: any) => {
        setSearch(e.target.value);

        try {
            setIsLoading(true);
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/findProduct`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: e.target.value,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                setIsLoading(false);
                return toast.error(result.message);
            }
            setIsLoading(false);
            return setProducts(result.products);
        } catch (error) {
            setIsLoading(false);
            toast.error("Something Went Wrong");
        }
    }

    return (
        <div className='flex flex-col gap-2 p-3'>
            <div className='flex flex-row gap-2 items-center justify-between'>
                <div className="flex flex-row gap-2 items-center">
                    <div className="flex flex-row gap-2 items-center border border-blue-500 rounded-md p-2 mb-2 w-100">
                        <IoSearch className="text-blue-500 text-3xl" />
                        <input
                            type="text"
                            placeholder={`${languageModal.language ? 'Search Any Product By Name...' : 'دَوِّر على أي منتج بالاسم...'}`}
                            value={search}
                            onChange={handleChange}
                            className="w-full h-10 outline-none"
                        />
                    </div>
                    <button className='bg-blue-500 p-2 border border-transparent rounded-md text-white font-semibold'
                        onClick={handleReset}
                    >
                        {languageModal.language ? 'Reset' : 'إعادة ضبط'}
                    </button>
                </div>
            </div>
            <div>
                {
                    isLoading ?
                        'Fetching'
                        :
                        <DisplayProducts
                            products={products}
                        />}
            </div>
        </div>
    )
}

export default SearchPage