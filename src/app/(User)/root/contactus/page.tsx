"use client";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperclip,
} from "react-icons/fa";
import { useState } from "react";
import Head from "next/head";
import toast from "react-hot-toast";
import useLanguage from "@/hooks/useLanguageModal";

const ContactUs = () => {
  const languageModal: any = useLanguage();

  const [formData, setFormData] = useState<any>({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_BASEURL}/api/inquiry`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );
      const result = await res.json();
      if (!result.success) {
        return toast.error(result.message);
      }
      setFormData({
        ...formData,
        name: "",
        company: "",
        email: "",
        phone: "",
        message: "",
      });
      toast.success(result.message);
    } catch (error) {
      toast.error("Something Went Wrong");
    }
  };

  return (
    <>

      <Head>
        <title>
          Contact Us | OSLO Furnitures - Premium Office Furniture Dubai
        </title>
        <meta
          name="description"
          content="Get in touch with OSLO Furnitures for premium office furniture solutions in Dubai. Visit our showroom or contact our team today."
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {`${languageModal.language
                  ? "Contact OSLO Furnitures"
                  : "اتصل بأثاث أوسلو"
                }`}
            </h1>
            <p className="text-xl max-w-2xl">
              {`${languageModal.language
                  ? "Premium office furniture solutions crafted in Dubai for businesses that value quality and design."
                  : "حلول أثاث المكاتب المتميزة المصممة في دبي للشركات التي تقدر الجودة والتصميم."
                }`}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Contact Form */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {`${languageModal.language ? "Get in Touch" : "تواصل معنا"}`}
                </h2>
                <form onSubmit={handleSubmit}>
                  <div className="mb-6">
                    <label
                      htmlFor="name"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      {`${languageModal.language ? "Your Name *" : "اسمك *"}`}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="company"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      {`${languageModal.language ? "Company Name" : "اسم الشركة"
                        }`}
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={formData.company}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        {`${languageModal.language
                            ? "Email Address *"
                            : "عنوان البريد الإلكتروني *"
                          }`}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-gray-700 font-medium mb-2"
                      >
                        {`${languageModal.language
                            ? "Phone Number"
                            : "رقم التليفون"
                          }`}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label
                      htmlFor="message"
                      className="block text-gray-700 font-medium mb-2"
                    >
                      {`${languageModal.language ? "Your Message *" : "رسالتك *"
                        }`}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                  >
                    {`${languageModal.language
                        ? "Submit Inquiry"
                        : "إرسال الاستفسار"
                      }`}
                  </button>
                </form>
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:w-1/2">
              <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {`${languageModal.language ? "Our Information" : "معلوماتنا"
                    }`}
                </h2>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <FaMapMarkerAlt className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {`${languageModal.language
                            ? "Showroom Address"
                            : "عنوان صالة العرض"
                          }`}
                      </h3>
                      <p className="text-gray-600">
                        {`${languageModal.language
                            ? "OSLO Furnitures"
                            : "أثاث أوسلو"
                          }`}
                        <br />
                        {`${languageModal.language
                            ? "Dubai Design District"
                            : "حي دبي للتصميم"
                          }`}
                        <br />
                        {`${languageModal.language
                            ? "Building 7, Showroom 12"
                            : "المبنى 7، صالة العرض 12"
                          }`}
                        <br />

                        {`${languageModal.language
                            ? "Dubai, United Arab Emirates"
                            : "دبي، الإمارات العربية المتحدة"
                          }`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <FaPhone className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {`${languageModal.language ? "Phone" : "هاتف"}`}
                      </h3>
                      <p className="text-gray-600">
                        <a
                          href="tel:+97142345678"
                          className="hover:text-blue-600"
                        >
                          +971 4 234 5678
                        </a>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-blue-100 p-3 rounded-full mr-4">
                      <FaEnvelope className="text-blue-600 text-xl" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {`${languageModal.language ? "Email" : "بريد إلكتروني"
                          }`}
                      </h3>
                      <p className="text-gray-600">
                        <a
                          href="mailto:info@oslofurnitures.com"
                          className="hover:text-blue-600"
                        >
                          info@oslofurnitures.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* About Section */}
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  {`${languageModal.language
                      ? "About OSLO Furnitures"
                      : "نبذة عن أثاث أوسلو"
                    }`}
                </h2>
                <p className="text-gray-600 mb-4">
                  {`${languageModal.language
                      ? "OSLO Furnitures is a premier office furniture manufacturer based in Dubai, UAE. We design and craft high-quality, ergonomic furniture solutions for modern workplaces."
                      : "أوسلو للأثاث شركة رائدة في تصنيع أثاث المكاتب، مقرها دبي، الإمارات العربية المتحدة. نصمم ونصنع حلول أثاث عالية الجودة ومريحة لأماكن العمل العصرية."
                    }`}
                </p>
                <p className="text-gray-600 mb-4">
                  {`${languageModal.language
                      ? "Visit our showroom in Dubai Design District to experience our collections firsthand and consult with our interior design specialists."
                      : "تفضل بزيارة صالة عرضنا في حي دبي للتصميم لتجربة مجموعاتنا بنفسك واستشارة خبراء التصميم الداخلي لدينا."
                    }`}
                </p>
                <p className="text-gray-600">
                  {`${languageModal.language
                      ? "All our products are manufactured in our Dubai facility using sustainable materials and the highest quality standards."
                      : "يتم تصنيع جميع منتجاتنا في منشأتنا بدبي باستخدام مواد مستدامة وأعلى معايير الجودة."
                    }`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
