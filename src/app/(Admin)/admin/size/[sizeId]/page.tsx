'use client';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter, useParams } from 'next/navigation';

import Heading from '@/components/adminComponents/Heading';
const Edit = () => {
    const [formData, setFormData] = useState<any>({ name: "", value: "" });
    const [errors, setErrors] = useState<any>({ name: "", color: "" });
    const params = useParams();
    const router = useRouter();
    const sizeId = params.sizeId;
    const validate = () => {
        const newErrors: any = {};
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.value) newErrors.value = "Billboard Image is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/size`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: sizeId,
                    name: formData.name,
                    value: formData.value,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            router.push('/admin/size');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    useEffect(() => {
        const getSize = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/size/route2`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: sizeId,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            setFormData({
                ...formData,
                name: result.size.name,
                value: result.size.value,
            });
        };
        getSize();
    }, [])
    return (
        <div className='h-screen'>
            <Heading
                title={`Edit Size`}
                description='Edit a New Size'
            />
            <div className='p-5'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col gap-2 relative'>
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
                            <div>
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="value" className='font-semibold'>Value</label>
                                    <input
                                        type="text"
                                        name='value'
                                        value={formData.value}
                                        onChange={handleChange}
                                        placeholder='Value'
                                        className="px-4 py-2 border rounded border-slate-400 w-60" />
                                </div>

                            </div>
                        </div>
                        <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] relative'>
                            Edit
                        </button>
                    </div>
                    {errors.value && <p className="text-red-500">{errors.value}</p>}

                </form>
            </div>

        </div>
    )
}

export default Edit