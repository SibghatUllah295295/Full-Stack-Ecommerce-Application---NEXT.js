'use client';
import React, { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { useParams } from 'next/navigation';

import Heading from '@/components/adminComponents/Heading';
const EditProvider = () => {
    const router = useRouter();
    const params = useParams();
    const providerId = params.providerId;
    const [formData, setFormData] = useState({
        name: "",
        companyName: "",
        email: "",
        phone: "",
    });
    const [errors, setErrors] = useState<any>({ name: "", color: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors: any = {};
        if (!formData.name) newErrors.name = "Name is required";
        if (!formData.companyName) newErrors.companyName = "Company Name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!formData.phone) newErrors.phone = "Phone Number is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/provider/route2`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id: providerId,
                    name: formData.name,
                    companyName: formData.companyName,
                    email: formData.email,
                    phone: formData.phone,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            return router.push('/admin/provider');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    useEffect(() => {
        const getProvider = async () => {
            try {
                const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/provider`, {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        id: providerId,
                    })
                });
                const result = await res.json();
                if (!result.success) {
                    return toast.error(result.message);
                }
                return setFormData({
                    ...formData,
                    name: result.provider.name,
                    companyName: result.provider.companyName,
                    email: result.provider.email,
                    phone: result.provider.phone,
                });
            } catch (error) {
                toast.error("Something Went Wrong");
            }
        };
        getProvider();
    }, [])

    return (
        <div className='h-screen'>
            <Heading
                title={`Edit Provider`}
                description='Edit Your Provider'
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
                        </div>
                        <div className='flex flex-col gap-5'>
                            <label htmlFor="companyName">Company Name</label>
                            <input
                                name="companyName"
                                type="text"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Company Name"
                                className="px-4 py-2 border rounded border-slate-400 w-60"
                            />
                            {errors.companyName && <p className="text-red-500">{errors.companyName}</p>}
                        </div>
                        <div className='flex flex-col gap-5'>
                            <label htmlFor="email">Email</label>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className="px-4 py-2 border rounded border-slate-400 w-60"
                            />
                            {errors.email && <p className="text-red-500">{errors.email}</p>}
                        </div>

                        <div className='flex flex-col gap-5'>
                            <label htmlFor="phone">Phone #</label>
                            <input
                                name="phone"
                                type="text"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone #"
                                className="px-4 py-2 border rounded border-slate-400 w-60"
                            />
                            {errors.phone && <p className="text-red-500">{errors.phone}</p>}
                        </div>
                        <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] relative'>Edit</button>
                    </div>


                </form>
            </div>

        </div>
    )
}

export default EditProvider