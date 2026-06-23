'use client';
import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Heading from '@/components/adminComponents/Heading';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
const EditeUser = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        isVerified: "",
        isAdmin: "",
    });
    const [errors, setErrors] = useState<any>({});
    const params = useParams();
    const router = useRouter();
    const userId = params.userId;

    const handleChange = (e: any) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }
    const validate = () => {
        const newErrors: any = {};
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.isVerified) newErrors.isVerified = "Is Verified is required";
        if (!formData.isAdmin) newErrors.Admin = "Is Admin is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/users`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    id: userId,
                    name: formData.name,
                    email: formData.email,
                    isVerified: formData.isVerified,
                    isAdmin: formData.isAdmin,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            return router.push('/admin/users');
        } catch (error) {
            toast.error("Something Went Wrong");
        }
    }
    useEffect(() => {
        const getUser = async () => {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/users`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: userId,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return;
            }
            setFormData({
                ...formData,
                name: result.user.name,
                email: result.user.email,
            });
        }
        getUser();
    }, []);
    return (
        <div className='h-screen'>
            <Heading
                title={`Edit User`}
                description='Edit a New User'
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
                                    <label htmlFor="value" className='font-semibold'>Email</label>
                                    <input
                                        type="email"
                                        name='email'
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder='Email'
                                        className="px-4 py-2 border rounded border-slate-400 w-60" />
                                </div>
                                {errors.email && <p className="text-red-500">{errors.email}</p>}
                            </div>
                            <div>
                                <div className="flex flex-row gap-1 items-center">
                                    <p className='font-semibold'>IsVerified</p>
                                    <select value={formData.isVerified} className='border border-black rounded-md p-1' onChange={(e: any) => setFormData({ ...formData, isVerified: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value='true'>True</option>
                                        <option value='false'>false</option>
                                    </select>
                                </div>
                                {errors.isVerified && <p className="text-red-500">{errors.isVerified}</p>}
                            </div>
                            <div className='mb-5'>
                                <div className="flex flex-row gap-1">
                                    <p className='font-semibold'>IsAdmin</p>
                                    <select value={formData.isAdmin} className='border border-black rounded-md p-1' onChange={(e: any) => setFormData({ ...formData, isAdmin: e.target.value })}>
                                        <option value="">Select</option>
                                        <option value='true'>True</option>
                                        <option value='false'>false</option>
                                    </select>
                                </div>
                                {errors.isAdmin && <p className="text-red-500">{errors.isAdmin}</p>}
                            </div>


                        </div>
                    </div>
                    <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] relative'>
                        Edit
                    </button>
                </form>
            </div>


        </div>
    )
}

export default EditeUser