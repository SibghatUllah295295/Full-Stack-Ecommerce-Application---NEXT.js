'use client';
import React, { useState, useEffect } from 'react'
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';
import Image from 'next/image';
import { MdOutlineHorizontalRule } from "react-icons/md";
import { TiTick } from "react-icons/ti";
import { Plus, Minus } from 'lucide-react';

import ProductFundamentals from '@/components/ProductFundamentals';
import DisplaySideProducts from '@/components/DisplaySideProducts';
import useCartData from '@/hooks/useCart.hooks';
import useLanguage from '@/hooks/useLanguageModal';
const Page = () => {
    const [product, setProduct] = useState<any>({});
    const [relatedProducts, setRelatedProducts] = useState<any>([]);
    const [currentImage, setCurrentImage] = useState<string>("");
    const [quant, setQuant] = useState<number>(1);
    const params = useParams();
    const languageModal: any = useLanguage();
    const productId = params.productId;
    const cart: any = useCartData();
    const handleCart = (data: any) => {
        const quantity = Number(quant);
        if (isNaN(quantity)) {
            console.error('Invalid quantity');
            return;
        }
        cart.add({
            id: data.id,
            url: data.images[0].url,
            name: data.name,
            color: data.color.name,
            price: data.price,
        },
            quantity
        );
        toast.success("Added Successfully");
    }
    useEffect(() => {
        const getProduct = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/product/route2?productId=${productId}`);
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            }
            setCurrentImage(result.product.images[0].url)
            setProduct(result.product);
            setRelatedProducts(result.relatedProducts);
        }
        getProduct();
    }, []);

    return (
        <div>
            <div className='grid grid-cols-1  md:grid-cols-2 gap-2'>
                {
                    product && product?.images
                        ?
                        <>
                            <div className='flex flex-col gap-2 p-3'>


                                <div className='relative w-[100%] h-[600px]'>
                                    <Image
                                        src={currentImage}
                                        alt="Product Image"
                                        layout='fill'
                                        priority={true}
                                        unoptimized={true}
                                    />
                                </div>
                                <div className='flex flex-row flex-wrap gap-3'>
                                    {
                                        product.images.map((image: any, index: any) => {
                                            return (
                                                <div
                                                    onClick={() => setCurrentImage(image.url)}
                                                    className={`relative w-30 h-30 border ${currentImage === image.url ? 'border-black w-35 h-35' : ''}  hover:border-black hover:w-35 hover:h-35 transition-all duration-100`} key={index}>
                                                    <Image
                                                        src={image.url}
                                                        alt="Product Image"
                                                        layout='fill'
                                                        priority={true}
                                                        unoptimized={true}
                                                        className='border border-transparent rounded-md cursor-pointer'
                                                    />
                                                </div>)
                                        })
                                    }
                                </div>
                            </div>



                            <div className='flex flex-col gap-2 p-8'>
                                <h1>{product?.name} - {product?.size?.name}</h1>
                                <div className='flex flex-row gap-1 items-center'>
                                    <h3 className='font-semibold'>{languageModal.language ? 'Dimensions:' : 'الأبعاد:'}</h3>
                                    <p>{product?.size?.value}</p>
                                </div>
                                <p>
                                    {
                                        product?.description
                                    }
                                </p>
                                <div className='flex flex-row gap-1 items-center'>
                                    <h3 className='font-semibold'>OSLO OFFICE FURNITURE</h3>
                                    <p><MdOutlineHorizontalRule /></p>
                                    <p>Elegance At Work</p>
                                </div>
                                <h1>AED{product?.price}</h1>
                                <div className='flex flex-row gap-1'>
                                    <h3 className='text-red-600'>{languageModal.language ? 'Fabric Color -' : 'لون القماش -'} </h3>
                                    <span>{product.color.name}</span>
                                </div>
                                <div style={{ backgroundColor: product?.color?.value }}
                                    className={`relative w-30 h-30 flex justify-center items-center text-3xl`}>
                                    <TiTick />
                                </div>
                                <div className='flex mt-3 flex-row gap-1 items-center'>
                                    <h3 className='text-red-600'>{languageModal.language ? 'Size -' : 'المقاس -'} </h3>
                                    <span >{product.size.value}</span>
                                </div>
                                <div className='flex flex-row gap-2 items-center mt-3'>
                                    <h2 className='font-semibold'>{languageModal.language ? 'Quantity' : 'الكمية'}</h2>
                                    <div className='flex flex-row gap-2 border border-blue-500 p-2 justify-center items-center round-md'>
                                        <p className='cursor-pointer'

                                        ><Plus
                                                onClick={() => {
                                                    setQuant(quant + 1)
                                                }}
                                                className='cursor-pointer'
                                            /></p>
                                        <p className='select-none'>{quant}</p>
                                        <p className='cursor-pointer'><Minus
                                            onClick={() => { if (quant > 1) { setQuant(quant - 1) } }}
                                            className='cursor-pointer'
                                        /></p>
                                    </div>

                                </div>
                                <button
                                    onClick={() => handleCart(product)}
                                    className='bg-blue-500 hover:bg-blue-400 active:bg-blue-800 text-white p-2 border border-transparent rounded-md'>
                                    {languageModal.language ? 'Add To Cart' : 'ضيف إلى السلة'}
                                </button>
                            </div>
                        </>
                        : ''
                }
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-2 mb-30 p-3'>
                <div>
                    <ProductFundamentals product={product} />
                </div>
                <div className='p-2 md:p-10 flex flex-col gap-1'>
                    <h1>{languageModal.language ? 'Related Products:' : 'منتجات ذات صلة:'}</h1>
                    <DisplaySideProducts
                        products={relatedProducts}
                    />
                </div>
            </div>
        </div>
    )
}

export default Page