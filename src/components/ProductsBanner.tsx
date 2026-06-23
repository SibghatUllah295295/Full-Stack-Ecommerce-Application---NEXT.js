"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";

const ProductsBanner = () => {
    return (
        <div className="relative bg-gradient-to-r from-blue-600 to-blue-400 text-white py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
            {/* Background pattern (optional) */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-[url('/pattern.svg')] bg-repeat"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Text content */}
                    <div className="flex-1 space-y-4 text-center md:text-left">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
                            Premium Office Furniture Collection
                        </h1>
                        <p className="text-lg sm:text-xl max-w-2xl">
                            Discover ergonomic designs that combine comfort, style and functionality for your workspace
                        </p>
                        <div className="pt-4">
                            <Link
                                href="#products"
                                className="inline-block bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition-colors duration-300"
                            >
                                Explore Products
                            </Link>
                        </div>
                    </div>

                    {/* Image - Replace with your actual product image */}
                    <div className="flex-1 flex justify-center">
                        <div className="relative w-full max-w-md h-64 md:h-80 rounded-lg overflow-hidden shadow-xl">
                            {/* <Image
                                src="/office-chair-banner.jpg" // Replace with your image path
                                alt="Premium Office Chair"
                                fill
                                className="object-cover"
                                priority
                            /> */}
                            Logo
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductsBanner;