"use client";
import React, { useState, useRef, useEffect } from "react";

type Props = {
    code?: any;
    length?: any;
    setUser?: any;
    setErrMessage?: any;
    errMessages?: any;
    updatedMessage?: any;
    screen?: any;
};

const OtpInput = ({
    code,
    length,
    setUser,
    setErrMessage,
    errMessages,
    updatedMessage,
    screen,
}: Props) => {
    const [checkOTP, setCheckOTP] = useState(true);
    const inputRefs = useRef<(HTMLInputElement | null)[]>(
        Array(length).fill(null)
    );
    const otpRegex = /^[0-9]{1,5}$/;

    useEffect(() => {
        if (errMessages === "Invalid otp" && code.length === 0) {
            setCheckOTP(false);
            setUser((prevState: any) => ({
                ...prevState,
                code: "",
            }));
        }
        setUser((prevState: any) => ({
            ...prevState,
            code: "",
        }));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [errMessages, updatedMessage]);

    const handleChange = (e: any, index: any) => {
        const value = e.target.value;
        if (!otpRegex.test(value)) {
            setErrMessage("Enter number only");
            setCheckOTP(false);
            setUser((prevState: any) => ({
                ...prevState,
                code: "",
            }));
            inputRefs.current[0]?.focus();
            return;
        }

        setUser((prevState: any) => ({
            ...prevState,
            code: prevState.code + value,
        }));

        if (value !== "" && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handlePaste = (e: any) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text/plain");

        if (pastedData.length === length && /^[0-9]{4}$/.test(pastedData)) {
            setUser((prevState: any) => ({
                ...prevState,
                code: pastedData,
            }));
        }
    };

    const handleKeyDown = (e: any, index: any) => {
        if (e.key === "Backspace") {
            setUser((prevOtp: any) => {
                const newCode = prevOtp.code.substring(0, index - 1);
                return {
                    ...prevOtp,
                    code: newCode,
                };
            });
            (inputRefs.current[index - 1] as HTMLInputElement)?.focus();
        } else if (e.key === "Delete") {
            setUser((prevOtp: any) => {
                const newCode =
                    prevOtp.code.substring(0, index) + prevOtp.code.substring(index + 1);
                return {
                    ...prevOtp,
                    code: newCode,
                };
            });
            (inputRefs.current[index - 1] as HTMLInputElement)?.focus();
        }
    };

    return (
        <div className="flex items-center justify-center">
            {Array.from({ length: length }, (_, index) => (
                <input
                    key={index}
                    name="code"
                    ref={(ref: any) => (inputRefs.current[index] = ref)}
                    type="text"
                    maxLength={1}
                    value={code[index] || ""}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    onPaste={handlePaste}
                    className={`${screen === "update"
                            ? "h-10 w-10 sm:h-[4.5rem] sm:w-20 "
                            : "h-10 w-10 sm:h-[4.5rem] sm:w-20"
                        }  rounded-[5px] border text-[#000]  ${checkOTP ? "border-[black]" : "border-[#F2451C]"
                        } text-normal  mx-3  border-[black] bg-white text-center outline-none lg:text-2xl xl:text-3xl  2xl:text-4xl `}
                />
            ))}
        </div>
    );
};

export default OtpInput;
