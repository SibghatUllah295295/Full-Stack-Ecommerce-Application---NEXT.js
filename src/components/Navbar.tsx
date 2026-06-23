"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiSearch, CiUser, CiShoppingCart } from "react-icons/ci";
import { AlignLeft, X } from "lucide-react";
import { IoIosArrowDown } from "react-icons/io";
import Image from "next/image";
import {
  FaChair,
  FaDesktop,
  FaTable,
  FaDoorOpen,
  FaBoxes,
  FaPhoneAlt,
  FaKeyboard,
  FaCouch,
  FaUsers,
  FaBuilding,
} from "react-icons/fa";

import {
  GiOfficeChair,
  GiDesk,
  GiPhone
} from "react-icons/gi";
import { GiTable } from "react-icons/gi";
import useLanguage from "@/hooks/useLanguageModal";
import Cart from "@/components/OurCart";
import useCartData from "@/hooks/useCart.hooks";
import toast from "react-hot-toast";

const Navbar = () => {
  const [adminDisplay, setAdminDisplay] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false);
  const path = usePathname();
  const cart = useCartData();
  const languageModal: any = useLanguage();

  const categories = [
    {
      name: "Chairs",
      icon: <GiOfficeChair className="w-6 h-6 text-blue-500 mx-auto" />, // More specific office chair icon
    },
    {
      name: "Desks",
      icon: <GiDesk className="w-6 h-6 text-blue-500 mx-auto" />, // Specific desk icon
    },
    {
      name: "Meeting Tables",
      icon: <GiTable className="w-6 h-6 text-blue-500 mx-auto" />, // Conference table icon
    },
    {
      name: "Reception Counters/Reception Areas",
      icon: <FaBuilding className="w-6 h-6 text-blue-500 mx-auto" />, // Building icon for reception
    },
    {
      name: "Storage",
      icon: <FaBoxes className="w-6 h-6 text-blue-500 mx-auto" />, // Kept boxes icon for storage
    },
    {
      name: "The POD/Phone Booth",
      icon: <img src="/assets/icons/phonebooth.png" alt="Phone booth icon" className="w-8 h-8" />, // Phone booth icon
    },
    {
      name: "Office Accessories",
      icon: <FaKeyboard className="w-6 h-6 text-blue-500 mx-auto" />, // Kept keyboard icon
    }
  ];


  const navItems = [
    {
      name: `${languageModal.language ? "Home" : "الرئيسية"}`,
      link: "/",
      isActive: path === "/",
      isDisplay: true,
      hasDropdown: false
    },
    {
      name: `${languageModal.language ? "Category" : "الفئات"}`,
      link: "/root/categories",
      isActive: path === "/root/categories",
      isDisplay: true,
      hasDropdown: true
    },
    {
      name: `${languageModal.language ? "Products" : "المنتجات"}`,
      link: "/root/products",
      isActive: path === "/root/products",
      isDisplay: true,
      hasDropdown: false
    },
    {
      name: `${languageModal.language ? "Project Gallery" : "معرض المشاريع"}`,
      link: "/root/projectgallery",
      isActive: path === "/root/projectgallery",
      isDisplay: true,
      hasDropdown: false
    },
    {
      name: `${languageModal.language ? "AboutUs" : "من نحن"}`,
      link: "/root/aboutus",
      isActive: path === "/root/aboutus",
      isDisplay: true,
      hasDropdown: false
    },
    {
      name: `${languageModal.language ? "ContactUs" : "تواصل معنا"}`,
      link: "/root/contactus",
      isActive: path === "/root/contactus",
      isDisplay: true,
      hasDropdown: false
    },
  ];

  const handleLogout = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASEURL}/api/logout`, {
      next: { revalidate: 0 },
    });
    const result = await res.json();
    if (!result.success) {
      return toast.error(result.message);
    }
    toast.success(result.message);
    window && window.location.reload();
  };

  useEffect(() => {
    const verifyAdmin = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_BASEURL}/api/verifyAdmin`
        );
        const result = await res.json();
        if (!result.success) {
          return;
        }
        setAdminDisplay(result.isAdmin);
        setIsAuthorized(result.isAuthorized);
      } catch (error) {
        console.log('_');
      }
    };
    verifyAdmin();
  }, []);

  const handleChange = (e: any) => {
    languageModal.setLanguage(e.target.value == "eng" ? true : false);
  };

  const toggleMobileCategory = () => {
    setMobileCategoryOpen(!mobileCategoryOpen);
  };

  return (
    <header>
      <nav className="sticky top-0 z-50 bg-white shadow-lg p-2">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center w-full h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <div className="relative w-20 h-20  sm:w-40 sm:h-40">
                <Image
                  src={"/assets/logo/logo2.png"}
                  alt="OSLO Logo"
                  layout="fill"
                  className="transition-transform duration-300 hover:scale-105 bg-transparent"
                />
              </div>
            </Link>


            <div className="flex flex-col-reverse gap-2 ">
              {/* Desktop Navigation */}
              <div className="hidden lg:flex items-center lg:space-x-8">
                {navItems.map((item, index) => (
                  <div key={index} className="relative group">
                    {
                      item.name === 'Category' ?
                        <Link
                          href={item.link}
                          className={`relative flex flex-row gap-1 items-center px-1 py-2 text-sm font-medium transition-colors duration-300 ${item.isActive
                            ? "text-blue-600 font-semibold"
                            : "text-gray-700 hover:text-blue-500"
                            }`}
                        >
                          {item.name}
                          <IoIosArrowDown />
                          {item.isActive && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"></span>
                          )}
                        </Link>
                        :
                        <Link
                          href={item.link}
                          className={`relative px-1 py-2 text-sm font-medium transition-colors duration-300 ${item.isActive
                            ? "text-blue-600 font-semibold"
                            : "text-gray-700 hover:text-blue-500"
                            }`}
                        >
                          {item.name}
                          {item.isActive && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"></span>
                          )}
                        </Link>

                    }

                    {item.hasDropdown && (
                      <div className="fixed left-0 right-0 mt-0 w-full bg-white shadow-lg p-8 hidden group-hover:block z-50">
                        <div className="max-w-screen-xl mx-auto flex">
                          {/* Left side text */}
                          <div className="w-1/3 pr-10">
                            <h3 className="text-3xl font-bold mb-6">OSLO</h3>
                            <p className="text-gray-600 mb-4 text-lg">
                              Your office reflects your business's identity. The interior design,
                              including the colors and style of your furniture, establishes the
                              ambience of your office and shapes the impression you leave on your
                              stakeholders.
                            </p>
                            <p className="text-gray-600 text-lg">
                              We prioritize our customers and are dedicated to offering exceptional
                              design and high-quality furniture at competitive prices!
                            </p>
                          </div>

                          {/* Right side categories */}
                          <div className="w-2/3">
                            <div className="grid grid-cols-4 gap-8">
                              {categories.map((category, idx) => (
                                <Link
                                  href={`/root/allProducts`}
                                  key={idx}
                                  className="group flex flex-col items-center p-4 rounded-lg transition-all duration-300 ease-in-out 
                hover:bg-gray-50 hover:shadow-md hover:-translate-y-1"
                                >
                                  <div className="mb-3 p-3 bg-blue-50 rounded-full transition-all duration-300 ease-in-out
                     group-hover:bg-blue-100 group-hover:scale-110 group-hover:shadow-sm">
                                    {category.icon}
                                  </div>
                                  <h3 className="text-center text-sm font-medium text-gray-900 
                    transition-all duration-300 ease-in-out
                    group-hover:text-blue-600 group-hover:font-semibold">
                                    {category.name}
                                  </h3>
                                  {/* Optional animated underline */}
                                  <div className="w-0 h-0.5 bg-blue-500 mt-1 transition-all duration-300 ease-in-out
                     group-hover:w-6"></div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {adminDisplay && (
                  <Link
                    href="/admin"
                    className={`relative px-1 py-2 text-sm font-medium transition-colors duration-300 ${path === "/admin"
                      ? "text-blue-600 font-semibold"
                      : "text-gray-700 hover:text-blue-500"
                      }`}
                  >
                    {languageModal.language ? "Admin" : "المدير"}
                    {path === "/admin" && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500 rounded-full"></span>
                    )}
                  </Link>
                )}

                {isAuthorized && (
                  <button
                    onClick={handleLogout}
                    className="text-sm font-medium text-red-500 hover:text-red-700 transition-colors duration-300"
                  >
                    {languageModal.language ? "Logout" : "تسجيل الخروج"}
                  </button>
                )}
              </div>

              {/* Icons and Mobile Menu Button */}
              <div className="flex items-center justify-end space-x-4 sm:space-x-4">
                {/* Search */}
                <Link href="/root/search" className="p-1">
                  <CiSearch className="w-5 h-5 text-gray-600 hover:text-blue-500 transition-colors duration-300" />
                </Link>

                {/* User */}
                {!isAuthorized && (
                  <Link href="/root/login" className="p-1">
                    <CiUser className="w-5 h-5 text-gray-600 hover:text-blue-500 transition-colors duration-300" />
                  </Link>
                )}

                {/* Cart */}
                <div className="relative p-1">
                  {cart.cartData.length > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center text-xs font-bold text-white bg-blue-500 rounded-full">
                      {cart.cartData.length}
                    </span>
                  )}
                  <CiShoppingCart
                    onClick={() => setShowCart(true)}
                    className="w-5 h-5 text-gray-600 hover:text-blue-500 transition-colors duration-300 cursor-pointer"
                  />
                </div>

                {/* Language Selector */}
                <div className="hidden sm:block">
                  <select
                    onChange={handleChange}
                    className="border border-black cursor-pointer rounded-md p-1 text-sm"
                  >
                    <option value="">Language</option>
                    <option value="eng">English</option>
                    <option value="arabic">Arabic</option>
                  </select>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="lg:hidden p-1 text-gray-600 hover:text-blue-500 focus:outline-none"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <AlignLeft className="w-6 h-6" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {/* Mobile Navigation Menu */}
        <div
          className={`lg:hidden bg-white shadow-xl overflow-hidden transition-all duration-300 ease-in-out ${mobileMenuOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navItems.map((item, index) => (
              <div key={index}>
                {item.hasDropdown ? (
                  <>
                    <button
                      onClick={toggleMobileCategory}
                      className={`flex items-center justify-between w-full px-3 py-3 rounded-md text-base font-medium ${item.isActive
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-gray-50 hover:text-blue-500"
                        }`}
                    >
                      {item.name}
                      <svg
                        className={`w-4 h-4 ml-2 transition-transform duration-200 ${mobileCategoryOpen ? "transform rotate-180" : ""
                          }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>

                    {mobileCategoryOpen && (
                      <div className="pl-4 space-y-2">
                        {/* Chairs */}
                        <CategoryWithSubcategories
                          name="Chairs"
                          subcategories={[
                            "Executive Chairs",
                            "Workstation Chairs",
                            "Visitor Chairs",
                            "Dining Chairs",
                            "Sofas",
                            "School & University Chairs"
                          ]}
                          onItemClick={() => setMobileMenuOpen(false)}
                        />

                        {/* Storage */}
                        <CategoryWithSubcategories
                          name="Storage"
                          subcategories={[
                            "Cabinets",
                            "Wardrobe",
                            "Padestals"
                          ]}
                          onItemClick={() => setMobileMenuOpen(false)}
                        />

                        {/* Office Accessories */}
                        <CategoryWithSubcategories
                          name="Office Accessories"
                          subcategories={[
                            "Safes",
                            "Power Distribution Unit",
                            "Cable Management"
                          ]}
                          onItemClick={() => setMobileMenuOpen(false)}
                        />

                        {/* Categories without subcategories */}
                        {categories
                          .filter(cat =>
                            !["Chairs", "Storage", "Office Accessories"].includes(cat.name)
                          )
                          .map((category, idx) => (
                            <CategoryWithSubcategories
                              key={idx}
                              name={category.name}
                              subcategories={["NoSubCategories"]}
                              onItemClick={() => setMobileMenuOpen(false)}
                            />
                          ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.link}
                    className={`block px-3 py-3 rounded-md text-base font-medium ${item.isActive
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-500"
                      }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}

            <div className="sm:hidden block w-full px-2">
              <select
                onChange={handleChange}
                className="border border-black cursor-pointer rounded-md p-1 text-sm w-full"
              >
                <option value="">Language</option>
                <option value="eng">English</option>
                <option value="arabic">Arabic</option>
              </select>
            </div>

            {adminDisplay && (
              <Link
                href="/admin"
                className={`block px-3 py-3 rounded-md text-base font-medium ${path === "/admin"
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50 hover:text-blue-500"
                  }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {languageModal.language ? "Admin" : "المدير"}
              </Link>
            )}

            {isAuthorized && (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-3 rounded-md text-base font-medium text-red-500 hover:bg-red-50 hover:text-red-700"
              >
                {languageModal.language ? "Logout" : "تسجيل الخروج"}
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Cart Component */}
      <Cart showCart={showCart} setShowCart={setShowCart} />
    </header>
  );
};
export default Navbar;

interface CategoryWithSubcategoriesProps {
  name: string;
  subcategories: string[];
  onItemClick: () => void;
}

const CategoryWithSubcategories = ({
  name,
  subcategories,
  onItemClick
}: CategoryWithSubcategoriesProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-l-2 border-gray-200 pl-3">
      <button
        onClick={() => subcategories[0] !== "NoSubCategories" && setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-blue-500"
      >
        <span>{name}</span>
        {subcategories[0] !== "NoSubCategories" && (
          <svg
            className={`w-4 h-4 ml-2 transition-transform duration-200 ${isOpen ? "transform rotate-180" : ""
              }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        )}
      </button>

      {isOpen && subcategories[0] !== "NoSubCategories" && (
        <div className="pl-4 space-y-1">
          {subcategories.map((subcat, idx) => (
            <Link
              key={idx}
              href={'/root/allProducts'}
              className="block py-2 text-sm text-gray-600 hover:text-blue-500"
              onClick={onItemClick}
            >
              {subcat}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};