'use client';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter, useParams } from 'next/navigation';

import Heading from '@/components/adminComponents/Heading';
import ImageUpload from '@/components/adminComponents/ImageUploader';
const EditCategory = () => {
    const router = useRouter();
    const params = useParams();
    const categoryId = params.categoryId;

    const [billboards, setBillboards] = useState<any[]>([]);
    const [selectedValue, setSelectedValue] = useState<string>("");
    const [imageUrl, setImageUrl] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [errors, setErrors] = useState<any>({ selectedValue: "", name: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    const validate = () => {
        const newErrors: any = {};
        if (!name.trim()) newErrors.name = "Name is required";
        if (!selectedValue) newErrors.selectedValue = "Billboard Image is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/category`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: categoryId,
                    name: name,
                    imageUrl: imageUrl,
                    billboardId: selectedValue,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            router.push('/admin/category');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    const handleSelectedChange = (e: any) => {
        setSelectedValue(e.target.value);
    }

    useEffect(() => {
        const getCategory = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/category/route2`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: categoryId,
                })
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            setImageUrl(result.category.imageUrl);
            setName(result.category.name);
            setSelectedValue(result.category.billboardId);
            setBillboards(result.billboards);
        };
        getCategory();
    }, [])

    return (
        <div className='h-screen'>
            <Heading
                title={`Edit Category`}
                description='Edit Category'
            />
            <div className='p-5'>
                <form onSubmit={handleSubmit}>
                    <ImageUpload
                        values={imageUrl ? [imageUrl] : []}
                        onChange={(url: string) => { setImageUrl(url) }}
                        onRemove={() => setImageUrl("")}
                    />
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="name" className='font-semibold '>Name</label>
                        <div className='flex flex-row gap-2'>
                            <input
                                name="name"
                                type="text"
                                value={name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="px-4 py-2 border rounded border-slate-400"
                            />
                            <select value={selectedValue} onChange={handleSelectedChange}>
                                <option value="">Select Billboard</option>
                                {
                                    billboards.map((billboard, index) => {
                                        return (
                                            <option value={billboard.id} key={index}>{billboard.name}</option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                        <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] text-white font-semibold' >Edit</button>
                    </div>
                    {errors.name && <p className="text-red-500">{errors.name}</p>}

                </form>
            </div>

        </div>
    )
}

export default EditCategory