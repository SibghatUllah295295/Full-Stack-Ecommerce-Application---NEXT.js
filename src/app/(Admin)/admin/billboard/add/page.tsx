'use client';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

import Heading from '@/components/adminComponents/Heading';
import ImageUpload from '@/components/adminComponents/ImageUploader';
const Add = () => {
    const router = useRouter();
    const [formData, setFormData] = useState<any>({
        fileUrl: '',
        name: '',
    });
    const [errors, setErrors] = useState<any>({ fileUrl: "", name: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors: any = {};
        if (!formData.name.trim()) newErrors.name = "Name is required";
        if (!formData.fileUrl) newErrors.fileUrl = "Billboard Image is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/billboard`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            router.push('/admin/billboard');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }
    return (
        <div className='h-screen'>
            <Heading
                title={`Create Billboard`}
                description='Add a New Billboard'
            />
            <div className='p-5'>
                <form onSubmit={handleSubmit}>
                    <ImageUpload
                        values={formData.fileUrl ? [formData.fileUrl] : []}
                        onChange={(url: string) => { setFormData({ ...formData, fileUrl: url }) }}
                        onRemove={() => setFormData({ ...formData, fileUrl: "" })}
                    />
                    {errors.fileUrl && <p className="text-red-500">{errors.fileUrl}</p>}
                    <div className='flex flex-col gap-2'>
                        <label htmlFor="name" className='font-semibold '>Name</label>
                        <div className='flex flex-row gap-2'>
                            <input
                                name="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="px-4 py-2 border rounded border-slate-400"
                            />
                            <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer'>Create</button>
                        </div>
                    </div>
                    {errors.name && <p className="text-red-500">{errors.name}</p>}

                </form>
            </div>

        </div>
    )
}

export default Add