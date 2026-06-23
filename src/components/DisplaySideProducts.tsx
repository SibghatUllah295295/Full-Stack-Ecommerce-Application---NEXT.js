'use client';
import React from 'react';
import { ShoppingCart, Expand } from 'lucide-react';
import { FaStar } from "react-icons/fa";
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';

import useCartData from '@/hooks/useCart.hooks';
import useLanguage from '@/hooks/useLanguageModal';
const DisplaySideProducts = ({ products }: { products: any }) => {
    const cart = useCartData();
    const languageModal: any = useLanguage();
    const handleCart = (product: any) => {
        cart.add({
            id: product.id,
            url: product.images[0].url,
            name: product.name,
            color: product.color.name,
            price: product.price,
            discount: product.discount,
        },
            1,
        );
        toast.success("Product Added Successfully");
    }
    return (
        <div className='mb-30'>

            {
                products && products.length > 0
                    ?
                    <div className='grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-5'>
                        {products.map((product: any, index: any) => (
                            <div
                                key={index}
                                className=' bg-white p-2 cursor-pointer shadow-sm hover:shadow-md transition-shadow 
                                flex flex-col items-center w-full aspect-square relative border border-slate-300 rounded-md'
                            >
                                <div className='group   relative w-full h-[100%] mb-2 sm:mb-3'>
                                    <Link href={`/root/products/${product.id}`}>
                                        <Image
                                            src={product.images[0].url}
                                            alt={product.name}
                                            fill
                                            priority={true}
                                            unoptimized={true}
                                            className='cover'
                                        />
                                    </Link>
                                    <div className="opacity-0 group-hover:opacity-40 transition-opacity duration-300 absolute inset-0 bg-black"></div>

                                    <div className="absolute bottom-3 w-full flex justify-center items-center gap-4 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className='bg-blue-500  flex justify-center items-center rounded-full p-2 hover:scale-110 transition-transform'>
                                            <Link href={`/root/products/${product.id}`}>
                                                <Expand className="text-white w-6 h-6" />
                                            </Link>
                                        </span>
                                    </div>

                                </div>
                                <div className='flex flex-col justify-start w-full'>
                                    <div className='flex flex-col gap-2'>
                                        <p className='font-semibold flex justify-start sm:text-base md:text-lg text-center p-2'>
                                            {product.name}
                                        </p>
                                        <p className="relative md:left-2 font-semibold text-xl flex flex-col justify-start w-full lg:flex-row">

                                            <span className="relative text-slate-500 px-1.5">
                                                {product.discount > 0 ? `AED${product.price}` : ''}
                                                {product.discount > 0 && (
                                                    <span className="absolute top-[55%] left-1.5 w-[75px] h-[1.5px] bg-slate-500 transform -translate-y-1/2"></span>
                                                )}
                                            </span>
                                            <span className='text-orange-600'>
                                                AED{product.price - ((product.price * product.discount) / 100)}
                                            </span>
                                        </p>
                                    </div>
                                    <div className='flex flex-row gap-1 mt-2 text-orange-600 text-xl relative left-1'>
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                    </div>
                                </div>
                                <div className='flex flex-row gap-2 border border-slate-300 text-white bg-blue-500 hover:bg-blue-400 active:bg-blue-800 w-full p-2 mt-2 rounded-sm'
                                    onClick={() => handleCart(product)}
                                >
                                    <ShoppingCart />
                                    Add To Cart
                                </div>
                            </div>
                        ))}
                    </div>
                    :
                    `${languageModal.language ? 'Not Found' : 'مش موجود'}`
            }
        </div>
    )
}

export default DisplaySideProducts;