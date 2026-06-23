'use client';
import { FaEnvelope } from "react-icons/fa";
import { Phone } from "lucide-react";
import { CiInstagram, CiYoutube, CiFacebook, CiTwitter } from "react-icons/ci";
import { IoArrowForwardCircle } from "react-icons/io5";
import Link from "next/link";

import NewLetterMail from "./newsLetterMail";
import useLanguage from "@/hooks/useLanguageModal";

const Footer = () => {
    const languageModal: any = useLanguage();


    const impLinks = [
        {
            text: `${languageModal.language ? 'Home' : 'الرئيسية'}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? 'Category' : 'الفئات'}`,
            link: "/root/categories",
        },
        {
            text: `${languageModal.language ? 'Products' : 'المنتجات'}`,
            link: "/root/products",
        },
        {
            text: `${languageModal.language ? 'Project Gallery' : 'معرض المشاريع'}`,
            link: "/root/projectgallery",
        },
        {
            text: `${languageModal.language ? 'ContactUs' : 'تواصل معنا'}`,
            link: "/root/contactus",
        },
        {
            text: `${languageModal.language ? 'AboutUs' : 'من نحن'}`,
            link: "/root/aboutus",
        },
        {
            text: `${languageModal.language ? 'Warranty Policy' : 'سياسة الضمان'}`,
            link: "/root/warrenty-policy",
        },
        {
            text: `${languageModal.language ? "Terms & Conditions" : 'الشروط والأحكام'}`,
            link: "/root/terms-and-conditions",
        },
        {
            text: `${languageModal.language ? "Privacy Policy" : 'سياسة الخصوصية'}`,
            link: "/root/privacy-policy",
        },
    ]

    const ranges = [
        {
            text: `${languageModal.language ? "Office Furniture" : "أثاث المكتب"}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? "Office Chairs" : "كراسي المكتب"}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? "Office Tables" : "طاولات المكتب"}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? "Executive Desks" : "مكاتب تنفيذية"}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? "Office Workstations" : "محطات العمل المكتبية"}`,
            link: "/",
        },
        {
            text: `${languageModal.language ? "Office Partitions" : "فواصل المكتب"}`,
            link: "/",
        }
    ]

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 w-full gap-5 bg-slate-800 p-5">
            <NewLetterMail />
            <div className="flex flex-col gap-5">
                <h1 className="text-white">
                    {languageModal.language ? 'Important Links' : 'روابط مهمة'}
                </h1>
                <div className={`sm:flex sm:flex-col sm:gap-1`}>
                    {
                        impLinks.map((link, index) => {
                            return (
                                <div className="flex flex-row gap-2 items-center" key={index}>
                                    <IoArrowForwardCircle className="text-white" />
                                    <Link href={link.link} className={`text-white hover:text-blue-500  cursor-pointer transition-all duration-150 `}>
                                        {link.text}
                                    </Link>
                                </div>
                            )
                        })
                    }
                </div>
            </div>

            <div className="flex flex-col gap-5">
                <h1 className="text-white">
                    {languageModal.language ? 'Our Ranges' : 'تشكيلاتنا'}
                </h1>
                <div className={` sm:flex sm:flex-col sm:gap-1`}>
                    {
                        ranges.map((range, index) => {
                            return (
                                <div className="flex flex-row gap-2 items-center" key={index}>
                                    <IoArrowForwardCircle className="text-white" />
                                    <Link href={range.link} className={`text-white hover:text-blue-500  cursor-pointer transition-all duration-150 `}>
                                        {range.text}
                                    </Link>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
            <div className="flex flex-col gap-6">
                <h1 className="text-white">
                    {languageModal.language ? 'Contact Us' : "تواصل معنا"}
                </h1>
                <div className={` sm:flex sm:flex-col sm:gap-4`}>
                    <p className={`text-white  cursor-pointer transition-all duration-150`}><span className="cursor-pointer hover:text-blue-500 flex flex-row gap-2"><FaEnvelope className="mt-1" />
                        example@office.com
                    </span></p>
                    <p className={`text-white  cursor-pointer transition-all duration-150 `}><span className="cursor-pointer hover:text-blue-500 flex flex-row gap-2 ">
                        <Phone />+12323412321</span></p>
                    <span className="flex flex-row gap-2 text-white sm:border-transparent sm:border-b-0 w-[80%] justify-center sm:justify-start">
                        <Link href="/"><CiFacebook className="text-4xl  hover:scale-125 cursor-pointer transition-all duration-150 hover:text-blue-500" /></Link>
                        <Link href="/"><CiInstagram className="text-4xl  hover:scale-125 cursor-pointer transition-all duration-150 hover:text-blue-500" /></Link>
                        <Link href="/"><CiYoutube className="text-4xl  hover:scale-125 cursor-pointer transition-all duration-150 hover:text-blue-500" /></Link>
                        <Link href="/"><CiTwitter className="text-4xl  hover:scale-125 cursor-pointer transition-all duration-150  hover:text-blue-500" /></Link>
                    </span>
                </div>
            </div>



        </div>
    );
};

export default Footer;
