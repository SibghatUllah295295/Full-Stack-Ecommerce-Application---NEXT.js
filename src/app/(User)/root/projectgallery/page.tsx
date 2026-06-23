'use client';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';

import DisplayProducts from '@/components/DisplayProducts';
import PaginationPage from '@/components/Pagination';
import useLanguage from '@/hooks/useLanguageModal';

const ProjectGallery = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [search, setSearch] = useState<string>("");
    const [sortValue, setSortValue] = useState<string>("");
    const [page, setPage] = useState<number>(1);
    const [pagination, setPagination] = useState<any>({
        totalPages: 0,
        currentPage: page,
        totalResults: 0,
    });
    const languageModal: any = useLanguage();

    const handleReset = () => {
        setSortValue("");
    }

    const handleSort = (e: any) => {
        setSortValue(e.target.value);
    }


    useEffect(() => {
        const getProducts = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/product?page=${page}&search=${search}&sortValue=${sortValue}`, {
                    next: { revalidate: 0 },
                });
                const result = await res.json();
                if (!result.success) {
                    return toast.error(result.message);
                }
                setPagination({
                    totalPages: result.totalPages,
                    currentPage: page,
                    totalResults: result.totalResults,
                });
                setProducts(result.products);
            } catch (error) {
                toast.error("Something Went Wrong");
            }
        }
        getProducts();
    }, [page, search, sortValue])

    return (
        <div>
            <div className='flex flex-col gap-2 p-3'>
                <h1>{languageModal.language ? 'Project Gallery' : 'معرض المشاريع'}</h1>
                <p>{languageModal.language ? 'View our Gallery Products' : 'شوف منتجات معرضنا'}</p>
            </div>
            <div className='p-3'>
                {
                    products && products.length > 0 ?
                        <div className='flex flex-col gap-2'>
                            <div className='flex flex-row gap-2 items-center justify-between'>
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

                            <div>
                                <DisplayProducts
                                    products={products}
                                />
                                <PaginationPage
                                    page={page}
                                    setPage={setPage}
                                    pagination={pagination}
                                />
                            </div>

                        </div>
                        :
                        ''
                }

            </div>
        </div>
    )
}

export default ProjectGallery;