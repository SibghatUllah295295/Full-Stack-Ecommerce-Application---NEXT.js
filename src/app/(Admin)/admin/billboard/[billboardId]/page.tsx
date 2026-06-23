'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

import Heading from '@/components/adminComponents/Heading';
import ImageUpload from '@/components/adminComponents/ImageUploader';
const EditBillboard = () => {
    const [billboard, setBillboard] = useState<any>({});
    const params = useParams();
    const router = useRouter();
    const billboardId: string = params.billboardId as string;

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
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    fileUrl: formData.fileUrl,
                    name: formData.name,
                    id: billboardId,
                }),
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

    useEffect(() => {
        const getBillboard = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/billboard/route2`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ id: billboardId }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            setBillboard(result.billboard);
            const newData = {
                fileUrl: result.billboard.imageUrl,
                name: result.billboard.name,
            }
            setFormData(newData);
            return;
        };
        getBillboard();
    }, []);
    return (
        <div className='h-screen'>
            <Heading
                title={`Edit Billboard`}
                description='Manage your billboard'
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
                            <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] ' >Edit</button>
                        </div>
                    </div>
                    {errors.name && <p className="text-red-500">{errors.name}</p>}

                </form>
            </div>

        </div>
    )
}

export default EditBillboard;