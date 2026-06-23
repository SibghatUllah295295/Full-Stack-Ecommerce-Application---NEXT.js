"use client";
import React, { useState } from "react";
import Link from "next/link";
import { FaChair, FaBoxes, FaUsers, FaCouch, FaDoorOpen, FaPhoneAlt, FaKeyboard } from "react-icons/fa";


import ProductsBanner from "@/components/ProductsBanner";
const AllProductsPage = () => {
    const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

    const categories = [
        {
            name: "Chairs",
            icon: <FaChair className="w-4 h-4 mr-2" />,
            subcategories: [
                "Executive Chairs",
                "Workstation Chairs",
                "Visitor Chairs",
                "Office Chairs",
                "Meeting Room Chairs",
                "Reception Chairs",
                "Gaming Chairs",
                "Break Out Room",
                "Dining Chairs",
                "Sofas",
                "Bar Stools",
                "Training Room Chairs"
            ]
        },
        {
            name: "Desks",
            icon: <FaBoxes className="w-4 h-4 mr-2" />,
            subcategories: []
        },
        {
            name: "Storage",
            icon: <FaBoxes className="w-4 h-4 mr-2" />,
            subcategories: ["Cabinets", "Wardrobe", "Padestals"]
        },
        {
            name: "Meeting and Shared Spaces",
            icon: <FaUsers className="w-4 h-4 mr-2" />,
            subcategories: []
        },
        {
            name: "Lounge and Reception Areas",
            icon: <FaCouch className="w-4 h-4 mr-2" />,
            subcategories: []
        },
        {
            name: "Vendors",
            icon: <FaDoorOpen className="w-4 h-4 mr-2" />,
            subcategories: []
        },
        {
            name: "Office Accessories",
            icon: <FaKeyboard className="w-4 h-4 mr-2" />,
            subcategories: ["Safes", "Power Distribution Unit", "Cable Management"]
        },
        {
            name: "Accessory Solutions",
            icon: <FaPhoneAlt className="w-4 h-4 mr-2" />,
            subcategories: []
        }
    ];

    const toggleCategory = (categoryName: string) => {
        setExpandedCategory(expandedCategory === categoryName ? null : categoryName);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <ProductsBanner />

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Categories Column - shown on all screens but with different layouts */}
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded-lg shadow-md md:sticky md:top-4">
                        <h2 className="text-xl font-bold mb-6 border-b pb-2">CATEGORIES</h2>
                        <div className="space-y-2">
                            {categories.map((category) => (
                                <div key={category.name} className="mb-2">
                                    <button
                                        onClick={() => toggleCategory(category.name)}
                                        className={`flex items-center justify-between w-full py-2 px-2 rounded-md ${expandedCategory === category.name
                                            ? "bg-blue-50 text-blue-600"
                                            : "text-gray-700 hover:bg-gray-50"
                                            }`}
                                    >
                                        <div className="flex items-center">
                                            {category.icon}
                                            <span>{category.name}</span>
                                        </div>
                                        {category.subcategories.length > 0 && (
                                            <svg
                                                className={`w-4 h-4 transition-transform ${expandedCategory === category.name ? "rotate-180" : ""
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        )}
                                    </button>

                                    {expandedCategory === category.name && category.subcategories.length > 0 && (
                                        <div className="ml-6 mt-1 space-y-1">
                                            {category.subcategories.map((subcategory) => (
                                                <Link
                                                    key={subcategory}
                                                    href="/root/allProducts"
                                                    className="block py-1 px-2 text-sm text-gray-600 hover:text-blue-500 hover:bg-blue-50 rounded-md"
                                                >
                                                    {subcategory}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Products Column - shown on all screens */}
                <div className="md:col-span-3">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">PRODUCTS</h2>
                            <div className="text-sm text-gray-500">0 Products Found</div>
                        </div>

                        <div className="text-center py-16">
                            <p className="text-gray-500 text-lg">No Products Found</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AllProductsPage;