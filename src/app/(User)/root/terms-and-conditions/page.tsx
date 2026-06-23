// app/terms-and-conditions/page.tsx
"use client";
import Head from "next/head";
import Link from "next/link";
import {
  FaGavel,
  FaShieldAlt,
  FaShoppingCart,
  FaExchangeAlt,
} from "react-icons/fa";
import useLanguage from "@/hooks/useLanguageModal";

export default function TermsAndConditions() {
  const languageModal: any = useLanguage();

  return (
    <>
      <Head>
        <title>
          Terms & Conditions | OSLO Furnitures - Premium Office Furniture Dubai
        </title>
        <meta
          name="description"
          content="Terms and conditions for OSLO Furnitures. Read our policies on orders, payments, deliveries, and warranties for our office furniture in Dubai."
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-28">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-block bg-white/20 p-4 rounded-full mb-6">
              <FaGavel className="text-4xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {`${
                languageModal.language
                  ? "Terms & Conditions"
                  : "الشروط والأحكام"
              }`}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {`${
                languageModal.language
                  ? "Governing the use of our services and purchase of our products"
                  : "إدارة استخدام خدماتنا وشراء منتجاتنا"
              }`}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Introduction */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${languageModal.language ? "Introduction" : "مقدمة"}`}
            </h2>
            <p className="text-gray-600 mb-4">
              {`${
                languageModal.language
                  ? "These Terms and Conditions govern your use of the OSLO Furnitures website and all purchases made through our platform. By accessing our website or placing an order, you agree to be bound by these terms."
                  : "تُنظّم هذه الشروط والأحكام استخدامك لموقع أثاث أوسلو الإلكتروني وجميع عمليات الشراء التي تتم عبر منصتنا. بدخولك إلى موقعنا الإلكتروني أو تقديمك طلبًا، فإنك توافق على الالتزام بهذه الشروط."
              }`}
            </p>
            <p className="text-gray-600">
              {`${
                languageModal.language
                  ? "OSLO Furnitures is a registered business in Dubai, United Arab Emirates, specializing in premium office furniture solutions."
                  : "أوسلو للأثاث هي شركة مسجلة في دبي، الإمارات العربية المتحدة، متخصصة في حلول أثاث المكاتب الفاخرة."
              }`}
            </p>
          </section>

          {/* Ordering Process */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              {`${languageModal.language ? "Ordering Process" : "عملية الطلب"}`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaShoppingCart className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language ? "Order Acceptance" : "قبول الطلب"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "All orders are subject to availability"
                        : "جميع الطلبات تخضع للتوافر"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "We reserve the right to refuse any order"
                        : "نحن نحتفظ بالحق في رفض أي طلب"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Order confirmation does not constitute acceptance"
                        : "تأكيد الطلب لا يشكل قبولاً"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Prices are valid at time of order placement"
                        : "الأسعار سارية في وقت تقديم الطلب"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaExchangeAlt className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language ? "Custom Orders" : "أوامر مخصصة"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Custom designs require 50% deposit"
                        : "تتطلب التصميمات المخصصة وديعة بنسبة 50٪"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Non-refundable once production begins"
                        : "غير قابلة للاسترداد بمجرد بدء الإنتاج"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Lead times vary (typically 4-6 weeks)"
                        : "تختلف أوقات التسليم (عادةً من 4 إلى 6 أسابيع)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Final approval required before manufacturing"
                        : "الموافقة النهائية مطلوبة قبل التصنيع"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaShieldAlt className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language ? "Payment Terms" : "شروط الدفع"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Full payment required before delivery"
                        : "مطلوب الدفع الكامل قبل التسليم"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "We accept Visa, Mastercard, and bank transfers"
                        : "نحن نقبل فيزا وماستركارد والتحويلات البنكية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "5% VAT applies to all UAE orders"
                        : "تُطبق ضريبة القيمة المضافة بنسبة 5% على جميع الطلبات داخل دولة الإمارات العربية المتحدة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "International bank charges borne by customer"
                        : "رسوم البنك الدولي التي يتحملها العميل"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Delivery & Installation */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "Delivery & Installation"
                  : "التسليم والتركيب"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${languageModal.language ? "Dubai & UAE" : "دبي وأوروبا"}`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Free delivery within Dubai city limits"
                        : "التوصيل مجاني داخل حدود مدينة دبي"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "AED 200 charge for other Emirates"
                        : "رسوم 200 درهم للإمارات الأخرى"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "2-5 business days for in-stock items"
                        : "2-5 أيام عمل للسلع المتوفرة في المخزون"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Installation services available (additional fee)"
                        : "خدمات التثبيت متاحة (رسوم إضافية)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Customer must provide parking/loading access"
                        : "يجب على العميل توفير إمكانية الوصول إلى مواقف السيارات/التحميل"
                    }`}
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${languageModal.language ? "International" : "دولي"}`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "FOB Dubai pricing"
                        : "أسعار فوب دبي"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Customer responsible for import duties"
                        : "العميل المسؤول عن الرسوم الجمركية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Shipping times vary by destination"
                        : "تختلف أوقات الشحن حسب الوجهة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "All international sales final"
                        : "جميع المبيعات الدولية نهائية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Marine insurance recommended"
                        : "يوصى بالتأمين البحري"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Returns & Warranty */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              {`${
                languageModal.language
                  ? "Returns & Warranty"
                  : "الإرجاع والضمان"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language ? "Return Policy" : "سياسة العائدات"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "7-day return period for standard items"
                        : "فترة إرجاع 7 أيام للعناصر القياسية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Items must be unused and in original packaging"
                        : "يجب أن تكون العناصر غير مستخدمة وفي عبوتها الأصلية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "20% restocking fee applies"
                        : "يتم تطبيق رسوم إعادة التخزين بنسبة 20٪"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Customer pays return shipping"
                        : "العميل يدفع رسوم الشحن المرتجعة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Custom orders cannot be returned"
                        : "لا يمكن إرجاع الطلبات المخصصة"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Warranty Coverage"
                      : "تغطية الضمان"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "5-year warranty on materials"
                        : "ضمان لمدة 5 سنوات على المواد"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "3-year warranty on workmanship"
                        : "ضمان لمدة 3 سنوات على جودة الصنع"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "7-year warranty on structural components"
                        : "ضمان لمدة 7 سنوات على المكونات الهيكلية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Commercial use reduces warranty period"
                        : "الاستخدام التجاري يقلل من فترة الضمان"
                    }`}
                  </li>
                  <li>
                    {`${languageModal.language ? "See full" : "انظر كاملا"}`}
                    <Link
                      href="/root/warrenty-policy"
                      className="text-blue-600 hover:underline"
                    >
                      {`${
                        languageModal.language
                          ? "warranty policy"
                          : "سياسة الضمان"
                      }`}
                    </Link>{" "}
                    {`${
                      languageModal.language
                        ? "for details"
                        : "للحصول على التفاصيل"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "Intellectual Property"
                  : "الملكية الفكرية"
              }`}
            </h2>
            <div className="text-gray-600 space-y-4">
              <p>
                {`${
                  languageModal.language
                    ? "All content on this website, including designs, text, graphics, and logos, is the property of OSLO Furnitures and protected by international copyright laws."
                    : "جميع المحتويات الموجودة على هذا الموقع الإلكتروني، بما في ذلك التصاميم والنصوص والرسومات والشعارات، هي ملكية شركة أوسلو للأثاث ومحمية بموجب قوانين حقوق النشر الدولية."
                }`}
              </p>
              <p>
                {`${
                  languageModal.language
                    ? "Customers may not reproduce, modify, or use our designs for commercial purposes without written permission."
                    : "لا يجوز للعملاء إعادة إنتاج أو تعديل أو استخدام تصميماتنا لأغراض تجارية دون الحصول على إذن كتابي."
                }`}
              </p>
              <p>
                {`${
                  languageModal.language
                    ? "Custom designs created for clients become the client's property upon full payment, excluding underlying design concepts that remain our intellectual property."
                    : "تصبح التصاميم المخصصة للعملاء ملكًا لهم عند سداد كامل المبلغ، باستثناء مفاهيم التصميم الأساسية التي تظل ملكيتنا الفكرية."
                }`}
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="mb-16">
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              {`${languageModal.language ? "Governing Law" : "القانون الحاكم"}`}
            </h2>
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <p className="text-gray-600">
                {`${
                  languageModal.language
                    ? "These terms shall be governed by and construed in accordance with the laws of the United Arab Emirates as applied in the Emirate of Dubai. Any disputes shall be subject to the exclusive jurisdiction of the Dubai courts."
                    : "تخضع هذه الشروط وتُفسَّر وفقًا لقوانين دولة الإمارات العربية المتحدة المعمول بها في إمارة دبي. وتخضع أي نزاعات للاختصاص القضائي الحصري لمحاكم دبي."
                }`}
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-blue-700 text-white rounded-xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {`${
                languageModal.language
                  ? "Questions About Our Terms?"
                  : "هل لديك أسئلة حول شروطنا؟"
              }`}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              {`${
                languageModal.language
                  ? "Our legal team is available to clarify any aspect of these terms and conditions."
                  : "فريقنا القانوني متاح لتوضيح أي جانب من جوانب هذه الشروط والأحكام."
              }`}
            </p>
            <div className="flex justify-center">
              <Link
                href="/root/contactus"
                className="border border-white z-1 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
              >
                {`${
                  languageModal.language
                    ? "Contact Legal Department"
                    : "اتصل بالإدارة القانونية"
                }`}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
