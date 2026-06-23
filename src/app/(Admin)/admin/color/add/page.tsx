'use client';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { HexColorPicker } from "react-colorful";

import Heading from '@/components/adminComponents/Heading';
const Add = () => {
    const router = useRouter();
    const [name, setName] = useState<string>("");
    const [color, setColor] = useState<string>("");
    const [errors, setErrors] = useState<any>({ name: "", color: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    };

    const validate = () => {
        const newErrors: any = {};
        if (!name.trim()) newErrors.name = "Name is required";
        if (!color) newErrors.color = "Billboard Image is required";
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
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/admin/color`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: name,
                    value: color,
                }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            };
            toast.success(result.message);
            router.push('/admin/color');
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    }

    return (
        <div className='h-screen'>
            <Heading
                title={`Create Color`}
                description='Add a New Color'
            />
            <div className='p-5'>
                <form onSubmit={handleSubmit}>
                    <div className='flex flex-col gap-2 relative'>
                        <label htmlFor="name" className='font-semibold'>Name</label>
                        <div className='flex flex-col gap-5'>
                            <input
                                name="name"
                                type="text"
                                value={name}
                                onChange={handleChange}
                                placeholder="Name"
                                className="px-4 py-2 border rounded border-slate-400 w-60"
                            />
                            {errors.name && <p className="text-red-500">{errors.name}</p>}
                            <div>
                                <HexColorPicker color={color} onChange={(data) => { setColor(data); }} />
                                <div className="flex flex-row gap-2">
                                    <input type="text" readOnly defaultValue={color} className="border border-black rounded-md p-1 mt-2" />
                                </div>

                            </div>
                        </div>
                        <button type='submit' className='border border-transparent rounded-md bg-blue-500 p-2 hover:bg-blue-400 active:bg-blue-800 cursor-pointer w-[200px] relative'>Create</button>
                    </div>
                    {errors.color && <p className="text-red-500">{errors.color}</p>}

                </form>
            </div>

        </div>
    )
}

export default Add