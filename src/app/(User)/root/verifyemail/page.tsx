"use client";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

import OtpInput from "./OtpInput";
import { useRouter, useSearchParams } from "next/navigation";
import useLanguage from "@/hooks/useLanguageModal";

const OtpPage = () => {
    const params = useSearchParams();
    const router = useRouter();
    const userEmail = params?.get("email");
    const [seconds, setSeconds] = useState(60);
    const [loading, setLoading] = useState(false);
    const [codeOtp, setCodeOtp] = useState({
        code: "",
        email: userEmail,
    });
    const languageModal: any = useLanguage();

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds((prevSeconds) => prevSeconds - 1);
        }, 1000);

        return () => {
            clearInterval(timer);
        };
    }, []);

    const VerifyOtp = async (e: any) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/otp-verification`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(codeOtp),
            });
            const result = await res?.json();
            setLoading(false);
            if (result.success) {
                toast.success("Signed Up Successfully");
                return router.push("/");
            } else {
                return toast.error(result.message);
            }
        } catch (err) {
            return toast.error("Something Went Wrong");
        }
    };

    const handleResendOtp = async (e: any) => {
        e.preventDefault();
        setSeconds(60);
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/resend-otp`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userEmail),
            });
            const result = await res.json();

            if (result.success) {
                return toast.success(result.message);
            }
        } catch (error) {
            return toast.error("Something Went Wrong");
        }
    };

    return (
        <div className="flex justify-center flex-col gap-2 m-10 items-center">
            <div className="flex flex-col justify-center items-center gap-10 text-[#000]">
                <div className="text-[25px] font-[600]  ">{languageModal.language ? 'Verification' : 'التأكيد'}</div>
                <div className="flex gap-2 flex-col justify-center items-center">
                    <div className="text-lg font-[700]">{languageModal.language ? 'Enter OTP code' : 'دخل رمز التحقق'}</div>
                    <div className="text-base font-[400] text-center">
                        {languageModal.language ? 'Enter the 5-digit code that we have receive to Email.' : 'دخل الكود المكوَّن من 5 أرقام اللي وصلنا على الإيميل'}
                    </div>
                </div>
            </div>
            <form className="flex flex-col gap-10 w-full justify-center items-center">
                <div className="my-6">
                    <OtpInput
                        code={codeOtp.code}
                        length={5}
                        setUser={setCodeOtp}
                        updatedMessage={""}
                    />
                </div>
                <div className="flex gap-3 items-center">
                    <div
                        onClick={handleResendOtp}
                        className={`${seconds > 0 ? "text-black" : "text-[#E33C12] cursor-pointer"
                            } text-sm font-semibold`}
                        style={{ pointerEvents: seconds > 0 ? "none" : "auto" }}
                    >
                        {languageModal.language ? 'Resend in' : 'إعادة الإرسال خلال'}
                    </div>
                    <div className="px-7 rounded-[40px] border border-[#E2E8F0] py-1 text-sm font-semibold text-[#1E293B] flex justify-center items-center">
                        {seconds < 0
                            ? "00:00"
                            : seconds < 10
                                ? `00:0${seconds}`
                                : `${Math.floor(seconds / 60)}:${seconds % 60 < 10 ? "0" : ""}${seconds % 60
                                }`}
                    </div>
                </div>
                <button
                    disabled={loading}
                    onClick={VerifyOtp}
                    className="bg-blue-500 flex justify-center text-lg font-bold items-center text-white p-[19px_123px_19px_123px] w-[40%] rounded-[40px]"
                >
                    {loading ? languageModal.language ? "Loading..." : 'جاري التحميل...' : languageModal.language ? "Continue" : 'استمر'}
                </button>
            </form>
        </div>
    );
};

export default OtpPage;
