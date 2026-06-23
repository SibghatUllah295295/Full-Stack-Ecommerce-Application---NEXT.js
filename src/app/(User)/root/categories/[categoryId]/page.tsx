'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { IoSearch } from 'react-icons/io5';

import DisplayProducts from '@/components/DisplayProducts';
import useLanguage from '@/hooks/useLanguageModal';

const CategoryPage = () => {


    const [category, setCategory] = useState<any>({});
    const [products, setProducts] = useState<any[]>([]);
    const [search, setSearch] = useState<string>("");
    const [sortValue, setSortValue] = useState<string>("");
    const languageModal: any = useLanguage();
    const params = useParams();
    const categoryId = params.categoryId;

    const handleReset = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/product`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: categoryId,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                toast.error(result.message);
            };
            setProducts(result.products);
            setSearch('');
            setSortValue('');
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    const handleChange = async (e: any) => {
        setSearch(e.target.value);

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/product`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: categoryId,
                    name: e.target.value
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error("Category Not Found");
            }
            return setProducts(result.products);
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }

    const handleSort = async (e: any) => {
        setSortValue(e.target.value);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/product/route2`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    categoryId: categoryId,
                    selectedSort: e.target.value,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            }
            return setProducts(result.products);
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    useEffect(() => {
        const getAllData = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/category`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: categoryId }),
            });
            const result = await res.json();
            if (!result.success) {
                toast.error(result.message);
                return setCategory({});
            }
            setCategory(result.category);
            setProducts(result.products);
        }
        getAllData();
    }, []);

    return (
        <div className='p-3'>
            <div className='relative w-full h-[300px]'>
                {
                    category.billboard ?
                        <Image
                            src={category.billboard.imageUrl}
                            alt="Category Billboard Image"
                            layout='fill'
                            unoptimized={true}
                            priority={true}
                        />
                        :
                        ''
                }
            </div>
            {
                products && products.length > 0 ?
                    <div className='flex flex-col gap-2'>
                        <div>
                            <h1 className='tex-3xl font-semibold m-3'>{category.name}</h1>
                        </div>
                        <div className='flex flex-row gap-2 items-center justify-between'>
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
                            </div>
                            <div className='flex flex-rwo gap-1 items-center relative right-2'>
                                <p className='font-semibold relative bottom-1'>{languageModal.language ? 'Filter' : 'تصفية'}</p>
                                <select value={sortValue} onChange={handleSort}
                                    className='border border-slate-300 p-1 rounded-md mb-2'
                                >
                                    <option value="">{languageModal.language ? 'Select Sort' : 'اختار الترتيب'}</option>
                                    <option value="lth">{languageModal.language ? 'Price Low To High' : 'السعر من الأقل للأعلى'}</option>
                                    <option value="htl">{languageModal.language ? 'Price High To Low' : 'السعر من الأعلى للأقل'}</option>
                                    <option value="atz">{languageModal.language ? 'Sort Product A To Z' : 'رتب المنتجات من أ إلى ي'}</option>
                                    <option value="zta">{languageModal.language ? 'Sort Product Z To A' : 'رتب المنتجات من ي إلى أ'}</option>
                                </select>
                            </div>

                        </div>
                        <div className='mb-2'>
                            <Button
                                onClick={handleReset}
                                className="bg-blue-500 text-font-semibold  text-white text-xl cursor-pointer active:bg-blue-800 hover:bg-blue-400"
                            >
                                {languageModal.language ? 'Reset' : 'إعادة ضبط'}
                            </Button>
                        </div>


                        <DisplayProducts
                            products={products}
                        />
                    </div>
                    :
                    ''
            }

        </div>
    )
}

export default CategoryPage;