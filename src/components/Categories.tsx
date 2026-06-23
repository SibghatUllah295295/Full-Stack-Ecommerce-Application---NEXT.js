import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { getAllCategories } from '@/server/actions/getAllCategories';
import Title from './Title';

const Categories = async () => {
    const categories = await getAllCategories();

    return (
        <div className='mb-10 bg-slate-200 p-4 md:p-6'>
            <Title
                title='Categories'
                desc='View our categories'
                aTitle='الفئات'
                aDesc='شوف فئاتنا'
            />
            <div className='grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5'>
                {categories.map((category, index) => (
                    <div
                        key={index}
                        className='bg-white p-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow flex flex-col items-center w-full aspect-square'>
                        <Link href={`/root/categories/${category.id}`} className='w-full h-full flex flex-col items-center'>
                            <div className='relative w-full h-[100%] mb-2 sm:mb-3'>
                                <Image
                                    src={category.imageUrl}
                                    alt={category.name}
                                    fill
                                    priority={true}
                                    unoptimized={true}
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

export default Categories;