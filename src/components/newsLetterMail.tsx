'use client';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { SiMinutemailer } from 'react-icons/si';

import useLanguage from '@/hooks/useLanguageModal';
const NewLetterMail = () => {
    const [email, setEmail] = useState<string>("");
    const languageModal: any = useLanguage();
    const handleChange = (e: any) => {
        e.preventDefault();
        setEmail(e.target.value);
    }

    const handleMail = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/newsletter-mail`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email: email }),
            });
            const result = await res.json();
            if (!result.success) {
                return toast.error(result.message);
            }
            setEmail("");
            return toast.success(result.message);
        }
        catch (error: any) {
            toast.error("Something Went Wrong");
        }
    }
    return (
        <div className="flex flex-col gap-3 text-white relative">
            <h1>Logo</h1>
            <p >{languageModal.language ? 'Join our newsletter for the latest updates and exclusive offers.' : 'اشترك في نشرتنا الإخبارية عشان توصلك آخر التحديثات والعروض الحصرية.'}</p>
            <div className="flex flex-row gap-2 border border-slate-400 rounded-md p-2">
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={handleChange}
                    placeholder={languageModal.language ? "Enter Your Email" : 'أدخل بريدك الإلكتروني'}
                    className=" outline-none" />
                <SiMinutemailer
                    onClick={handleMail}
                    className="animate-accordion-down cursor-pointer hover:bg-blue-500 active:bg-blue-400 text-white text-5xl bg-blue-800 p-2 rounded-full absolute right-2" />
            </div>
        </div>
    )
}

export default NewLetterMail