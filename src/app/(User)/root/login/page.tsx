'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

import useLanguage from '@/hooks/useLanguageModal';

const Login = () => {
    const router = useRouter();
    const [formData, setFormData] = useState<any>({
        email: '',
        password: '',
    });
    const languageModal: any = useLanguage();

    const [errors, setErrors] = useState<any>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors: any = {};
        if (!formData.email.trim()) newErrors.email = "Email is required";
        if (!formData.password) newErrors.password = "Password is required";
        return newErrors;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: formData.email, password: formData.password }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            router.push("/");
            return toast.success(result.message);
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    return (
        <>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-2'>
                <div className='relative'>
                    <div className=" relative w-full h-screen flex flex-col justify-center items-center">
                        {/* <h1 className='absolute left-3 top-3'><Link href="/">Logo</Link></h1> */}
                        <h2 className="text-2xl font-bold mb-4 p-2">Wellcome to Oslo Office Furniture Trading</h2>
                        <form onSubmit={handleSubmit} className=" relative flex flex-col gap-4 w-[80%]">

                            <label htmlFor="name" className='font-semibold '>Email</label>
                            <input
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email"
                                className="px-4 py-2 border rounded border-slate-400"
                            />
                            {errors.email && <p className="text-red-500">{errors.email}</p>}
                            <label htmlFor="name" className='font-semibold '>Password</label>
                            <input
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                className="px-4 py-2 border rounded border-slate-400"
                            />
                            {errors.password && <p className="text-red-500">{errors.password}</p>}
                            {/* <small className='absolute right-3 bottom-15 underline text-blue-500 cursor-pointer'>Forget Password</small> */}
                            <br />
                            <div className="flex justify-center items-center">
                                <button type="submit" className="cursor-pointer bg-blue-500 text-white py-2 rounded hover:bg-blue-600 w-[30%] ">
                                    Log In
                                </button>
                            </div>
                            <p className='text-center'>

                                {languageModal.language ? "Don't have an account?" : "ما عندك حساب؟"}

                                <span className='underline text-blue-500  '><Link href='/root/signup'>Sign Up</Link></span></p>
                        </form>
                    </div>
                </div>

                <div className='hidden md:block'>
                    <div className='relative w-[100%] h-[80%] mt-17  lg:mt-0 lg:w-full lg:h-screen'>
                        <Image
                            src="https://workspace.com.pk/wp-content/uploads/2023/10/Swift-chair-1.jpg"
                            alt="Chair Image"
                            layout='fill'
                            priority
                            className='object-cover p-2 lg:p-0'
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Login
