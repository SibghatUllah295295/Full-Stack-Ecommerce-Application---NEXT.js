// app/warranty/page.tsx
"use client";
import Head from "next/head";
import Link from "next/link";
import { FaShieldAlt, FaTools, FaExchangeAlt, FaPhone } from "react-icons/fa";
import useLanguage from "@/hooks/useLanguageModal";

export default function WarrantyPolicy() {
  const languageModal: any = useLanguage();

  return (
    <>
      <Head>
        <title>
          Warranty Policy | OSLO Furnitures - Premium Office Furniture Dubai
        </title>
        <meta
          name="description"
          content="OSLO Furnitures warranty policy for our premium office furniture. Learn about coverage, terms, and how to make a claim."
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-28">
          <div className="container mx-auto px-4 text-center">
            <div className="inline-block bg-white/20 p-4 rounded-full mb-6">
              <FaShieldAlt className="text-4xl" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {`${languageModal.language ? "Warranty Policy" : "سياسة الضمان"}`}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {`${
                languageModal.language
                  ? "Our commitment to quality and your peace of mind"
                  : "التزامنا بالجودة وراحة البال"
              }`}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Overview Section */}
          <section className="mb-20">
            <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                {`${
                  languageModal.language
                    ? "Warranty Overview"
                    : "نظرة عامة على الضمان"
                }`}
              </h2>
              <p className="text-gray-600 mb-6">
                {`${
                  languageModal.language
                    ? "At OSLO Furnitures, we stand behind the quality of our products.All our office furniture comes with comprehensive warranty coverage against manufacturing defects. Below you'll find detailed information about what's covered, for how long, and how to make a warranty claim."
                    : "في أثاث أوسلو، نحرص على جودة منتجاتنا. جميع أثاث مكاتبنا مشمول بضمان شامل ضد عيوب التصنيع. ستجد أدناه معلومات مفصلة حول ما يشمله الضمان، ومدته، وكيفية تقديم طلب للحصول عليه."
                }`}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Materials Warranty"
                        : "ضمان المواد"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "5 years on all materials"
                        : "5 سنوات على جميع المواد"
                    }`}
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Workmanship Warranty"
                        : "ضمان الصنعة"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "3 years on all craftsmanship"
                        : "3 سنوات على جميع الحرف اليدوية"
                    }`}
                  </p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Structural Warranty"
                        : "الضمان الهيكلي"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "7 years on structural components"
                        : "7 سنوات على المكونات الهيكلية"
                    }`}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Coverage Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
              {`${languageModal.language ? "What's Covered" : "ما هو المغطى"}`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaTools className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${
                      languageModal.language
                        ? "Manufacturing Defects"
                        : "عيوب التصنيع"
                    }`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Material flaws (cracking, peeling, or abnormal wear)"
                        : "عيوب المواد (التشقق أو التقشير أو التآكل غير الطبيعي)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Structural failures under normal use"
                        : "الأعطال الهيكلية في ظل الاستخدام العادي"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Mechanical failures of moving parts"
                        : "الأعطال الميكانيكية للأجزاء المتحركة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Finish defects (peeling, cracking, or discoloration)"
                        : "عيوب التشطيب (التقشير أو التشقق أو تغير اللون)"
                    }`}
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <FaExchangeAlt className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold">
                    {`${languageModal.language ? "Remedies" : "العلاجات"}`}
                  </h3>
                </div>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Repair of defective components"
                        : "إصلاح المكونات المعيبة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Replacement of defective parts or entire product"
                        : "استبدال الأجزاء المعيبة أو المنتج بأكمله"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Refund or credit at our discretion"
                        : "استرداد أو رصيد حسب تقديرنا"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "On-site service for commercial clients in Dubai"
                        : "خدمة في الموقع للعملاء التجاريين في دبي"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Exclusions Section */}
          <section className="mb-20 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "What's Not Covered"
                  : "ما لا يشمله التأمين"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-600">
                  {`${
                    languageModal.language
                      ? "Warranty Exclusions"
                      : "استثناءات الضمان"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Damage from improper use, abuse, or neglect"
                        : "الضرر الناتج عن سوء الاستخدام أو الإساءة أو الإهمال"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Normal wear and tear (scratches, dents from use)"
                        : "التآكل والتلف الطبيعي (الخدوش والانبعاجات الناتجة عن الاستخدام)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Damage from improper assembly or installation"
                        : "الضرر الناتج عن التجميع أو التثبيت غير السليم"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Modifications or repairs by unauthorized personnel"
                        : "التعديلات أو الإصلاحات التي يقوم بها أفراد غير مصرح لهم"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Damage from environmental factors (sun, humidity, etc.)"
                        : "الأضرار الناجمة عن العوامل البيئية (الشمس والرطوبة وغيرها)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Commercial use exceeding specified weight limits"
                        : "الاستخدام التجاري يتجاوز حدود الوزن المحددة"
                    }`}
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-red-600">
                  {`${
                    languageModal.language
                      ? "Commercial Use Limitations"
                      : "قيود الاستخدام التجاري"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "24/7 use environments (reduced to 2 years)"
                        : "بيئات الاستخدام على مدار الساعة طوال أيام الأسبوع (تم تقليصها إلى عامين)"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "High-traffic commercial applications"
                        : "التطبيقات التجارية ذات الحركة المرورية العالية"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Furniture used in restaurants or food service"
                        : "الأثاث المستخدم في المطاعم أو خدمات الطعام"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Outdoor or non-climate-controlled use"
                        : "الاستخدام في الهواء الطلق أو غير الخاضع للتحكم في المناخ"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Claims Process */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
              {`${
                languageModal.language
                  ? "Warranty Claim Process"
                  : "عملية المطالبة بالضمان"
              }`}
            </h2>
            <div className="flex flex-col space-y-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3 bg-blue-100 p-8 rounded-xl text-center">
                  <div className="text-5xl font-bold text-blue-700 mb-4">1</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {`${languageModal.language ? "Contact Us" : "اتصل بنا"}`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "Reach out with your proof of purchase and details of the issue"
                        : "تواصل معنا مع إثبات الشراء وتفاصيل المشكلة"
                    }`}
                  </p>
                </div>
                <div className="md:w-2/3">
                  <h4 className="text-lg font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Required Information:"
                        : "المعلومات المطلوبة:"
                    }`}
                  </h4>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>
                      {`${
                        languageModal.language
                          ? "Original invoice or proof of purchase"
                          : "الفاتورة الأصلية أو إثبات الشراء"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Product model and serial number"
                          : "طراز المنتج والرقم التسلسلي"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Clear photos/video of the defect"
                          : "صور/فيديو واضح للعيب"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Description of the issue and when it appeared"
                          : "وصف المشكلة ومتى ظهرت"
                      }`}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                <div className="md:w-1/3 bg-blue-100 p-8 rounded-xl text-center">
                  <div className="text-5xl font-bold text-blue-700 mb-4">2</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {`${languageModal.language ? "Evaluation" : "تقييم"}`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "Our team will assess your claim within 5 business days"
                        : "سيقوم فريقنا بتقييم مطالبتك خلال 5 أيام عمل"
                    }`}
                  </p>
                </div>
                <div className="md:w-2/3">
                  <h4 className="text-lg font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Assessment Process:"
                        : "عملية التقييم:"
                    }`}
                  </h4>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>
                      {`${
                        languageModal.language
                          ? "Review of provided documentation"
                          : "مراجعة الوثائق المقدمة"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Technical assessment by our quality team"
                          : "التقييم الفني من قبل فريق الجودة لدينا"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Determination of coverage eligibility"
                          : "تحديد أهلية التغطية"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Proposed resolution options"
                          : "خيارات الحل المقترحة"
                      }`}
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3 bg-blue-100 p-8 rounded-xl text-center">
                  <div className="text-5xl font-bold text-blue-700 mb-4">3</div>
                  <h3 className="text-xl font-semibold mb-2">
                    {`${languageModal.language ? "Resolution" : "دقة"}`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "We'll implement the approved remedy"
                        : "سوف نقوم بتنفيذ العلاج المعتمد"
                    }`}
                  </p>
                </div>
                <div className="md:w-2/3">
                  <h4 className="text-lg font-semibold mb-2">
                    {`${
                      languageModal.language
                        ? "Possible Outcomes:"
                        : "النتائج المحتملة:"
                    }`}
                  </h4>
                  <ul className="list-disc pl-5 text-gray-600 space-y-2">
                    <li>
                      {`${
                        languageModal.language
                          ? "Authorized repair by our service team"
                          : "إصلاح معتمد من قبل فريق الخدمة لدينا"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Replacement part shipment"
                          : "شحنة قطع الغيار"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Product replacement (if repair not feasible)"
                          : "استبدال المنتج (إذا لم يكن الإصلاح ممكنًا)"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "On-site service for commercial clients in UAE"
                          : "خدمة في الموقع للعملاء التجاريين في الإمارات العربية المتحدة"
                      }`}
                    </li>
                    <li>
                      {`${
                        languageModal.language
                          ? "Credit note for future purchases"
                          : "مذكرة ائتمان للمشتريات المستقبلية"
                      }`}
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* International Warranty */}
          <section className="mb-20 bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              {`${
                languageModal.language
                  ? "International Warranty Terms"
                  : "شروط الضمان الدولي"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "GCC Countries"
                      : "دول مجلس التعاون الخليجي"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Full warranty coverage applies"
                        : "تنطبق تغطية الضمان الكاملة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Free shipping for replacement parts"
                        : "شحن مجاني لقطع الغيار"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Service available through local partners"
                        : "الخدمة متاحة من خلال الشركاء المحليين"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Response time: 10-15 business days"
                        : "وقت الاستجابة: 10-15 يوم عمل"
                    }`}
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">
                  {`${
                    languageModal.language
                      ? "Outside GCC"
                      : "خارج دول مجلس التعاون الخليجي"
                  }`}
                </h3>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>
                    {`${
                      languageModal.language
                        ? "Warranty coverage limited to parts only"
                        : "تغطية الضمان تقتصر على الأجزاء فقط"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Customer responsible for shipping costs"
                        : "العميل مسؤول عن تكاليف الشحن"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Service available at authorized centers"
                        : "الخدمة متاحة في المراكز المعتمدة"
                    }`}
                  </li>
                  <li>
                    {`${
                      languageModal.language
                        ? "Response time: 15-20 business days"
                        : "وقت الاستجابة: 15-20 يوم عمل"
                    }`}
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-blue-700 text-white rounded-xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {`${
                languageModal.language
                  ? "Need Warranty Support?"
                  : "هل تحتاج إلى دعم الضمان؟"
              }`}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              {`${
                languageModal.language
                  ? "Our customer service team is ready to assist with any warranty questions or claims."
                  : "فريق خدمة العملاء لدينا جاهز لمساعدتك في أي أسئلة أو مطالبات تتعلق بالضمان."
              }`}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                href="/root/contactus"
                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-2"
              >
                <FaPhone />
                {`${
                  languageModal.language ? "Contact Support" : "اتصل بالدعم"
                }`}
              </Link>
              <Link
                href="/root/contactus"
                className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
              >
                {`${
                  languageModal.language ? "Submit Inquiry" : "إرسال الاستفسار"
                }`}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
