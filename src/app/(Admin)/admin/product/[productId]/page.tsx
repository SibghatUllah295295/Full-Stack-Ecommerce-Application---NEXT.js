'use client';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter, useParams } from 'next/navigation';
import ImageUpload from '../components/ImageUpload';

import Heading from '@/components/adminComponents/Heading';
const Add = () => {

    const [product, setProduct] = useState<any>({});
    const [categories, setCategories] = useState<any[]>([]);
    const [providers, setProviders] = useState<any[]>([]);
    const [colors, setColors] = useState<any[]>([]);
    const [sizes, setSizes] = useState<any[]>([]);
    const [formData, setFormData] = useState<any>({
        name: "",
        description: "",
        discount: 0,
        price: 0,
        isFeatured: "",
        isArchived: "",
        categoryId: "",
        providerId: "",
        colorId: "",
        sizeId: "",
    });
    const [images, setImages] = useState<string[]>([]);

    const router = useRouter();
    const params = useParams();
    const productId = params.productId;
    const [errors, setErrors] = useState<any>({ name: "", color: "" });

    const handleChange = (e: any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors: any = {};
        if (images.length === 0) newErrors.images = "Images are required";
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.description) newErrors.description = "Company Name is required";
        if (!formData.discount) newErrors.discount = "Email is required";
        if (!formData.price) newErrors.price = "Phone Number is required";
        if (typeof formData.isFeatured === 'string') {
            if (!formData.isFeatured) newErrors.isFeatured = "Is Featured is required";
        }
        if (typeof formData.isArchived === 'string') {
            if (!formData.isArchived) newErrors.isArchived = "Is Archived is required";
        }
        if (!formData.categoryId) newErrors.categoryId = "Is Archived is required";
        if (!formData.colorId) newErrors.colorId = "Color is required";
        if (!formData.sizeId) newErrors.sizeId = "Size is required";
        if (isNaN(Number(formData.price))) newErrors.priceType = "Price Must be number"
        if (isNaN(Number(formData.discount))) newErrors.discountType = "Price Must be number";
        return newErrors;
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/product/route2`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: productId,
                    images: images,
                    name: formData.name,
                    description: formData.description,
                    discount: formData.discount,
                    price: formData.price,
                    isFeatured: formData.isFeatured,
                    isArchived: formData.isArchived,
                    categoryId: formData.categoryId,
                    providerId: formData.providerId,
                    colorId: formData.colorId,
                    sizeId: formData.sizeId,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            return router.push('/admin/product');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    useEffect(() => {
        const getAllData = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/product`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ id: productId }),
                });
                const result = await res.json();
                if (!result.success) {
                    return;
                };
                setFormData({
                    ...formData,
                    name: result.product.name,
                    description: result.product.description,
                    discount: result.product.discount,
                    price: result.product.price,
                    isFeatured: result.product.isFeatured,
                    isArchived: result.product.isArchived,
                    categoryId: result.product.categoryId,
                    providerId: result.product?.providerId,
                    colorId: result.product.colorId,
                    sizeId: result.product.sizeId,
                });
                const imagesArray = result.product.images.map((image: any) => {
                    return image.url;
                });
                setImages(imagesArray);
                setCategories(result.categories);
                setProviders(result.providers);
                setColors(result.colors);
                setSizes(result.sizes);
                return;
            } catch (error) {
                return toast.error("Something Went Wrong");
            }
        };
        getAllData();
    }, []);
    return (
        <div>
            <Heading
                title={`Edit Product`}
                description='Edit Your Product'
            />
            <div className='p-5'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col gap-2 relative'>
                        <div>
                            <ImageUpload
                                values={images && images.length > 0 ? images : []}
                                onChange={(urlData: string[]) => {
                                    setImages(urlData);
                                }}
                                onRemove={(url: string) => {
                                    const images2: string[] = images.filter((current) => current !== url);
                                    setImages(images2);
                                }}
                            />
                            {errors.images && <p className="text-red-500">{errors.images}</p>}
                        </div>
                        <div>
                            <label htmlFor="name" className='font-semibold'>Name</label>
                            <div className='flex flex-col gap-5'>
                                <input
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Name"
                                    className="px-4 py-2 border rounded border-slate-400 w-60"
                                />
                                {errors.name && <p className="text-red-500">{errors.name}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="name" className='font-semibold'>Description</label>
                            <div className='flex flex-col gap-5'>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder='Write Product Description'
                                    className='border border-black w-80'
                                ></textarea>
                                {errors.description && <p className="text-red-500">{errors.description}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="discount" className='font-semibold'>{`${"Discount ( % )"}`}</label>
                            <div className='flex flex-col gap-5'>
                                <input
                                    name="discount"
                                    type="number"
                                    value={formData.discount}
                                    onChange={handleChange}
                                    placeholder="Discount %"
                                    className="px-4 py-2 border rounded border-slate-400 w-60"
                                />
                                {errors.discount && <p className="text-red-500">{errors.discount}</p>}
                                {errors.discountType && <p className="text-red-500">{errors.discountType}</p>}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="price" className='font-semibold'>{`${'Price ( AED )'}`}</label>
                            <div className='flex flex-col gap-5'>
                                <input
                                    name="price"
                                    type="number"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Price"
                                    className="px-4 py-2 border rounded border-slate-400 w-60"
                                />
                                {errors.price && <p className="text-red-500">{errors.price}</p>}
                                {errors.priceType && <p className="text-red-500">{errors.priceType}</p>}
                            </div>
                            <div className='flex flex-col gap-3 mt-3'>
                                <div className='flex flex-row gap-1'>
                                    <label htmlFor="isFeatured" className='font-semibold'>Is Featured</label>
                                    <select name='isFeatured' value={formData.isFeatured} className='border border-black rounded-md p-1' onChange={(e: any) => setFormData({ ...formData, isFeatured: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value='true'>True</option>
                                        <option value='false'>false</option>
                                    </select>
                                    {errors.isFeatured && <p className="text-red-500">{errors.isFeatured}</p>}
                                </div>
                                <div className='flex flex-row gap-1'>
                                    <label htmlFor="isArchived" className='font-semibold'>Is Archived</label>
                                    <select name='isArchived' value={formData.isArchived} className='border border-black rounded-md p-1' onChange={(e: any) => setFormData({ ...formData, isArchived: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value='true'>True</option>
                                        <option value='false'>false</option>
                                    </select>
                                    {errors.isArchived && <p className="text-red-500">{errors.isArchived}</p>}
                                </div>
                                <div className='flex flex-row gap-4 items-center'>
                                    <label htmlFor="category" className='font-semibold'>Category</label>
                                    <select name="category" value={formData.categoryId} onChange={(e: any) => setFormData({
                                        ...formData,
                                        categoryId: e.target.value,
                                    })}
                                        className='border border-black rounded-md p-2'
                                    >
                                        {
                                            categories && categories.length > 0
                                                ?
                                                <option value="">Select</option>
                                                :
                                                <option value="">0 Categories</option>
                                        }
                                        {
                                            categories && categories.length > 0
                                                ?
                                                categories.map((category: any, index: any) => {
                                                    return (
                                                        <option value={category.id} key={index}>
                                                            {category.name}
                                                        </option>
                                                    )
                                                })
                                                :
                                                ''
                                        }
                                    </select>
                                    {errors.categories && <p className="text-red-500">{errors.categories}</p>}
                                </div>
                                <div className='flex flex-row gap-5 items-center'>
                                    <label htmlFor="provider" className='font-semibold'>Provider</label>
                                    <select name="provider" value={formData.providerId} onChange={(e: any) => setFormData({
                                        ...formData,
                                        providerId: e.target.value,
                                    })}
                                        className='border border-black rounded-md p-2'
                                    >
                                        {
                                            providers && providers.length > 0
                                                ?
                                                <option value="">Select</option>
                                                :
                                                <option value="">0 Providers</option>
                                        }
                                        {
                                            providers && providers.length > 0
                                                ?
                                                providers.map((provider: any, index: any) => {
                                                    return (
                                                        <option value={provider.id} key={index}>
                                                            {provider.name}
                                                        </option>
                                                    )
                                                })
                                                :
                                                ''
                                        }
                                    </select>
                                    {errors.providers && <p className="text-red-500">{errors.providers}</p>}
                                </div>
                                <div className='flex flex-row gap-10 items-center'>
                                    <label htmlFor="color" className='font-semibold'>Color</label>
                                    <select name="color" value={formData.colorId} onChange={(e: any) => setFormData({
                                        ...formData,
                                        colorId: e.target.value,
                                    })}
                                        className='border border-black rounded-md p-2'
                                    >
                                        {
                                            colors && colors.length > 0
                                                ?
                                                <option value="">Select</option>
                                                :
                                                <option value="">0 Colors</option>
                                        }
                                        {
                                            colors && colors.length > 0
                                                ?
                                                colors.map((color: any, index: any) => {
                                                    return (
                                                        <option value={color.id} key={index}>
                                                            {color.name}
                                                        </option>
                                                    )
                                                })
                                                :
                                                ''
                                        }
                                    </select>
                                    {errors.colors && <p className="text-red-500">{errors.colors}</p>}
                                </div>
                                <div className='flex flex-row gap-12 items-center'>
                                    <label htmlFor="size" className='font-semibold'>Size</label>
                                    <select name="size" value={formData.sizeId} onChange={(e: any) => setFormData({
                                        ...formData,
                                        sizeId: e.target.value,
                                    })}
                                        className='border border-black rounded-md p-2'
                                    >
                                        {
                                            sizes && sizes.length > 0
                                                ?
                                                <option value="">Select</option>
                                                :
                                                <option value="">0 Sizes</option>
                                        }
                                        {
                                            sizes && sizes.length > 0
                                                ?
                                                sizes.map((size: any, index: any) => {
                                                    return (
                                                        <option value={size.id} key={index}>
                                                            {size.name}
                                                        </option>
                                                    )
                                                })
                                                :
                                                ''
                                        }
                                    </select>
                                    {errors.sizes && <p className="text-red-500">{errors.sizes}</p>}
                                </div>
                            </div>
                        </div>
                        <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] relative'>
                            Edit
                        </button>
                    </div>


                </form >
            </div >

        </div >
    )
}

export default Add