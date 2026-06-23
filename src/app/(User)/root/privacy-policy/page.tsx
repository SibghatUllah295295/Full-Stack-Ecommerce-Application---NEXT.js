// app/privacy-policy/page.tsx
"use client";
import Head from "next/head";
import Link from "next/link";
import { FaLock, FaUserShield, FaDatabase, FaEnvelope } from "react-icons/fa";
import useLanguage from "@/hooks/useLanguageModal";

export default function PrivacyPolicy() {
  const languageModal: any = useLanguage();

  return (
    <>
      <Head>
        <title>
          Privacy Policy | OSLO Furnitures - Premium Office Furniture Dubai
        </title>
        <meta
          name="description"
          content="OSLO Furnitures privacy policy. Learn how we collect, use, and protect your personal information in compliance with UAE data protection laws."
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-28">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-block bg-white/20 p-4 rounded-full mb-6">
              <FaLock className="text-4xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {`${
                languageModal.language ? "Privacy Policy" : "سياسة الخصوصية"
              }`}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {`${
                languageModal.language
                  ? "Protecting your personal information is our priority"
                  : "حماية معلوماتك الشخصية هي أولويتناالخصوصية"
              }`}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Introduction */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${languageModal.language ? "Introduction " : "مقدمة"}`}
            </h2>
            <p className="text-gray-600 mb-4">
              {`${
                languageModal.language
                  ? "OSLO Furnitures is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or make a purchase."
                  : "تلتزم أوسلو للأثاث بحماية خصوصيتك. توضح سياسة الخصوصية هذه كيفية جمع معلوماتك واستخدامها والإفصاح عنها وحمايتها عند زيارتك لموقعنا الإلكتروني أو إجراء عملية شراء."
              }`}
            </p>
            <p className="text-gray-600">
              {`${
                languageModal.language
                  ? "This policy complies with UAE data protection regulations and the Dubai International Financial Centre (DIFC) Data Protection Law where applicable."
                  : "تتوافق هذه السياسة مع لوائح حماية البيانات في دولة الإمارات العربية المتحدة وقانون حماية البيانات لمركز دبي المالي العالمي (DIFC)، حيثما ينطبق ذلك."
              }`}
            </p>
          </section>

          {/* Data Collection */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              {`${
                languageModal.language
                  ? "Information We Collect"
                  : "المعلومات التي نجمعها"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaUserShield className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language
                        ? "Personal Data"
                        : "البيانات الشخصية"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Name and contact information"
                        : "الاسم ومعلومات الاتصال"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Billing and shipping addresses"
                        : "عناوين الفواتير والشحن"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Payment details (processed securely)"
                        : "تفاصيل الدفع (معالجة بشكل آمن)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Company information for B2B clients"
                        : "معلومات الشركة لعملاء B2B"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaDatabase className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language ? "Usage Data" : "بيانات الاستخدام"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "IP address and browser type"
                        : "عنوان IP ونوع المتصفح"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Pages visited and time spent"
                        : "الصفحات التي تمت زيارتها والوقت المستغرق"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Referring website information"
                        : "إحالة معلومات الموقع"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Interaction with our products"
                        : "التفاعل مع منتجاتنا"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaEnvelope className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language ? "Communications" : "الاتصالات"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Email correspondence"
                        : "مراسلات البريد الإلكتروني"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Customer service inquiries"
                        : "استفسارات خدمة العملاء"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Feedback and survey responses"
                        : "ردود الفعل واستجابات الاستطلاع"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Product customization requests"
                        : "طلبات تخصيص المنتج"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Usage */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "How We Use Your Information"
                  : "كيف نستخدم معلوماتك"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Primary Uses"
                      : "الاستخدامات الأساسية"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Process and fulfill your orders"
                        : "معالجة طلباتك وتنفيذها"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Provide customer support"
                        : "توفير دعم العملاء"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Communicate about your account"
                        : "التواصل بشأن حسابك"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Improve our products and services"
                        : "تحسين منتجاتنا وخدماتنا"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Prevent fraudulent transactions"
                        : "منع المعاملات الاحتيالية"
                    }`}
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language ? "With Your Consent" : "بموافقتك"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Send marketing communications"
                        : "إرسال الاتصالات التسويقية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Share with trusted partners for service delivery"
                        : "شارك مع شركاء موثوق بهم لتقديم الخدمة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Use for research and analytics"
                        : "الاستخدام للأبحاث والتحليلات"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Display personalized content"
                        : "عرض المحتوى المخصص"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Protection */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              {`${
                languageModal.language
                  ? "Data Protection Measures"
                  : "تدابير حماية البيانات"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Technical Safeguards"
                      : "الضمانات الفنية"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "SSL encryption for all data transfers"
                        : "تشفير SSL لجميع عمليات نقل البيانات"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Secure payment processing (PCI DSS compliant)"
                        : "معالجة الدفع الآمنة (متوافقة مع PCI DSS)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Regular security audits"
                        : "عمليات تدقيق أمنية منتظمة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Access controls and authentication"
                        : "ضوابط الوصول والمصادقة"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Organizational Measures"
                      : "التدابير التنظيمية"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Employee confidentiality agreements"
                        : "اتفاقيات سرية الموظفين"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Data protection training"
                        : "التدريب على حماية البيانات"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Limited access to personal data"
                        : "الوصول المحدود إلى البيانات الشخصية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Secure document disposal policies"
                        : "سياسات التخلص الآمن من المستندات"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Data Sharing */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "Data Sharing & Disclosure"
                  : "مشاركة البيانات والإفصاح عنها"
              }`}
            </h2>
            <div className="text-gray-600 space-y-4">
              <p>
                {`${
                  languageModal.language
                    ? "We may share your information with third parties only in these circumstances:"
                    : "يجوز لنا مشاركة معلوماتك مع أطراف ثالثة فقط في هذه الظروف:"
                }`}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {`${
                    languageModal.language
                      ? "With service providers necessary for order fulfillment (shipping carriers, payment processors)"
                      : "مع مقدمي الخدمات اللازمين لتلبية الطلب (شركات الشحن ومعالجات الدفع)"
                  }`}
                </li>
                <li>
                  {`${
                    languageModal.language
                      ? "When required by UAE law or legal process"
                      : "عندما يقتضي القانون أو الإجراءات القانونية في دولة الإمارات العربية المتحدة ذلك"
                  }`}
                </li>
                <li>
                  {`${
                    languageModal.language
                      ? "To protect our rights or the safety of others"
                      : "لحماية حقوقنا أو سلامة الآخرين"
                  }`}
                </li>
                <li>
                  {`${
                    languageModal.language
                      ? "With your explicit consent for specific purposes"
                      : "مع موافقتك الصريحة لأغراض محددة"
                  }`}
                </li>
              </ul>
              <p>
                {`${
                  languageModal.language
                    ? "We never sell your personal data to third parties for marketing purposes."
                    : "نحن لا نبيع بياناتك الشخصية إلى أطراف ثالثة لأغراض التسويق."
                }`}
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              {`${
                languageModal.language
                  ? "Your Data Rights"
                  : "حقوق البيانات الخاصة بك"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Access & Control"
                      : "الوصول والتحكم"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Request access to your personal data"
                        : "طلب الوصول إلى بياناتك الشخصية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Correct inaccurate information"
                        : "تصحيح المعلومات غير الدقيقة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Request deletion of your data"
                        : "طلب حذف بياناتك"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Object to certain processing"
                        : "الاعتراض على معالجة معينة"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">
                  {`${languageModal.language ? "Preferences" : "التفضيلات"}`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Opt-out of marketing communications"
                        : "إلغاء الاشتراك في الاتصالات التسويقية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Manage cookie preferences"
                        : "إدارة تفضيلات ملفات تعريف الارتباط"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Withdraw consent (where applicable)"
                        : "سحب الموافقة (حيثما ينطبق ذلك)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Request data portability"
                        : "طلب إمكانية نقل البيانات"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "Cookies & Tracking Technologies"
                  : "ملفات تعريف الارتباط وتقنيات التتبع"
              }`}
            </h2>
            <div className="text-gray-600 space-y-4">
              <p>
                {`${
                  languageModal.language
                    ? "We use cookies and similar technologies to enhance your experience on our website:"
                    : "نحن نستخدم ملفات تعريف الارتباط وتقنيات مماثلة لتحسين تجربتك على موقعنا الإلكتروني:"
                }`}
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  {languageModal.language ? (
                    <>
                      <strong>Essential Cookies:</strong> Necessary for website
                      functionality
                    </>
                  ) : (
                    "ملفات تعريف الارتباط الأساسية: ضرورية لوظائف الموقع"
                  )}
                </li>

                <li>
                  {languageModal.language ? (
                    <>
                      <strong>Performance Cookies:</strong> Help us improve our
                      site
                    </>
                  ) : (
                    "ملفات تعريف الارتباط الخاصة بالأداء: ساعدنا في تحسين موقعنا"
                  )}
                </li>
                <li>
                  {
                    languageModal.language ? (
                      <>
                        <strong>Functional Cookies:</strong> Remember your
                        preferences
                      </>
                    ) : (
                      "ملفات تعريف الارتباط الوظيفية: تذكر تفضيلاتك"
                    )
                  }
                </li>
                <li>
                  {
                    languageModal.language ? (
                      <>
                        <strong>Marketing Cookies:</strong> Used with your
                        consent for personalized ads
                      </>
                    ) : (
                      "ملفات تعريف الارتباط التسويقية: تُستخدم بموافقتك للإعلانات المخصصة"
                    )
                  }
                </li>
              </ul>
              <p>
                {`${
                  languageModal.language
                    ? "You can manage your cookie preferences through your browser settings or our cookie consent tool."
                    : "يمكنك إدارة تفضيلات ملفات تعريف الارتباط الخاصة بك من خلال إعدادات المتصفح الخاص بك أو أداة موافقة ملفات تعريف الارتباط الخاصة بنا."
                }`}
              </p>
            </div>
          </section>

          {/* Policy Updates */}
          <section className="mb-16 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language ? "Policy Updates" : "تحديثات السياسة"
              }`}
            </h2>
            <div className="text-gray-600 space-y-4">
              <p>
                {`${
                  languageModal.language
                    ? "We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. We will notify you of significant changes through our website or by email when appropriate."
                    : "قد نقوم بتحديث سياسة الخصوصية هذه دوريًا لتعكس التغييرات في ممارساتنا أو متطلباتنا القانونية. سنُخطركم بالتغييرات المهمة عبر موقعنا الإلكتروني أو عبر البريد الإلكتروني عند الاقتضاء."
                }`}
              </p>
              <p>
                {`${
                  languageModal.language
                    ? "This policy was last updated on "
                    : "تم تحديث هذه السياسة آخر مرة في"
                }`}{" "}
                {new Date().toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
                .
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="bg-blue-700 text-white rounded-xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {`${
                languageModal.language ? "Privacy Concerns?" : "مخاوف الخصوصية؟"
              }`}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              {`${
                languageModal.language
                  ? "Contact our Data Protection Officer with any questions about your personal data."
                  : "اتصل بمسؤول حماية البيانات لدينا لأي أسئلة حول بياناتك الشخصية."
              }`}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/root/contactus"
                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
              >
                {`${languageModal.language ? "Contact DPO" : "اتصل بـ DPO"}`}
              </Link>
              <Link
                href="/root/contactus"
                className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
              >
                {`${
                  languageModal.language
                    ? "Submit Data Request"
                    : "إرسال طلب البيانات"
                }`}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
