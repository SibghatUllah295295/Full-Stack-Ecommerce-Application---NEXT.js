"use client";
import Head from "next/head";
import { FaAward, FaUsers, FaBoxOpen, FaLeaf } from "react-icons/fa";
import Image from "next/image";
import useLanguage from "@/hooks/useLanguageModal";
import Link from "next/link";

export default function AboutUs() {
  const languageModal: any = useLanguage();

  return (
    <>
      
      <Head>
        <title>
          About Us | OSLO Furnitures - Premium Office Furniture Dubai
        </title>
        <meta
          name="description"
          content="Discover OSLO Furnitures' journey in crafting premium office furniture in Dubai. Learn about our values, craftsmanship, and commitment to quality."
        />
      </Head>

      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-900 to-blue-700 text-white py-28">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {`${languageModal.language ? "Our Story" : "قصتنا"}`}
            </h1>
            <p className="text-xl max-w-3xl mx-auto">
              {`${
                languageModal.language
                  ? "Crafting exceptional workspaces in Dubai since 2015"
                  : "تصميم مساحات عمل استثنائية في دبي منذ عام 2015"
              }`}
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          {/* Our Story Section */}
          <section className="mb-20">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/2">
                {/* <Image
                                    src="/images/about-showroom.jpg"
                                    alt="OSLO Furnitures Showroom"
                                    width={600}
                                    height={400}
                                    className="rounded-xl shadow-lg"
                                    priority
                                /> */}
                Logo
              </div>
              <div className="lg:w-1/2">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  {`${languageModal.language ? "Who We Are" : "من نحن"}`}
                </h2>
                <p className="text-gray-600 mb-4">
                  {`${
                    languageModal.language
                      ? "Founded in 2015, OSLO Furnitures has grown from a small workshop to Dubai's premier office furniture manufacturer. Our name reflects Scandinavian-inspired design principles - simplicity, functionality, and beauty."
                      : "تأسست شركة أوسلو للأثاث عام ٢٠١٥، وتطورت من ورشة صغيرة إلى شركة رائدة في تصنيع أثاث المكاتب في دبي. يعكس اسمنا مبادئ التصميم المستوحاة من الطراز الاسكندنافي - البساطة، والعملية، والجمال."
                  }`}
                </p>
                <p className="text-gray-600 mb-4">
                  {`${
                    languageModal.language
                      ? "Based in Dubai Design District, we combine European design aesthetics with local craftsmanship to create office furniture that enhances productivity and elevates workspaces."
                      : "يقع مقرنا في حي دبي للتصميم، ونجمع بين جماليات التصميم الأوروبية والحرفية المحلية لابتكار أثاث مكتبي يعزز الإنتاجية ويرفع مستوى مساحات العمل."
                  }`}
                </p>
                <p className="text-gray-600">
                  {`${
                    languageModal.language
                      ? "Every piece we create is manufactured in our Dubai facility using sustainable materials and time-honored techniques that ensure lasting quality."
                      : "يتم تصنيع كل قطعة نصنعها في منشأتنا بدبي باستخدام مواد مستدامة وتقنيات عريقة تضمن جودة تدوم طويلاً."
                  }`}
                </p>
              </div>
            </div>
          </section>

          {/* Our Values Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
              {`${
                languageModal.language ? "Our Core Values" : "قيمنا الأساسية"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <FaAward className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {`${
                    languageModal.language
                      ? "Quality Craftsmanship"
                      : "جودة الصناعة"
                  }`}
                </h3>
                <p className="text-gray-600">
                  {`${
                    languageModal.language
                      ? "We obsess over every detail to deliver furniture built to last for generations."
                      : "نحن نهتم بكل التفاصيل لنقدم لكم أثاثًا مصممًا ليدوم لأجيال."
                  }`}
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <FaUsers className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {`${
                    languageModal.language
                      ? "Client-Centric"
                      : "مُركّز على العميل"
                  }`}
                </h3>
                <p className="text-gray-600">
                  {`${
                    languageModal.language
                      ? "Your workspace needs drive our designs. We listen first, then create."
                      : "احتياجات مساحة عملك هي ما يدفعنا لتصميماتنا. نستمع أولًا، ثم نبتكر."
                  }`}
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <FaBoxOpen className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {`${
                    languageModal.language ? "Custom Solutions" : "حلول مخصصة"
                  }`}
                </h3>
                <p className="text-gray-600">
                  {`${
                    languageModal.language
                      ? "Bespoke designs tailored to your space, brand, and workflow."
                      : "تصميمات مخصصة تناسب مساحتك وعلامتك التجارية وسير عملك."
                  }`}
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-md text-center">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                  <FaLeaf className="text-blue-600 text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  {`${
                    languageModal.language
                      ? "Sustainable Practices"
                      : "الممارسات المستدامة"
                  }`}
                </h3>
                <p className="text-gray-600">
                  {`${
                    languageModal.language
                      ? "Eco-conscious materials and responsible manufacturing processes."
                      : "مواد صديقة للبيئة وعمليات تصنيع مسؤولة."
                  }`}
                </p>
              </div>
            </div>
          </section>

          {/* Manufacturing Process */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
              {`${
                languageModal.language
                  ? "Our Manufacturing Process"
                  : "عملية التصنيع لدينا"
              }`}
            </h2>
            <div className="flex flex-col space-y-12">
              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3">
                  {/* <Image
                                        src="/images/design-process.jpg"
                                        alt="Design Process"
                                        width={400}
                                        height={300}
                                        className="rounded-xl shadow-lg"
                                    /> */}
                  Manufacturing process Image
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-semibold mb-4 text-blue-700">
                    {`${
                      languageModal.language
                        ? "1. Design & Planning"
                        : "1. التصميم والتخطيط"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "Our in-house design team collaborates with clients to create furniture that perfectly fits their space and brand identity. Using 3D modeling software, we visualize concepts before any materials are cut."
                        : "يتعاون فريق التصميم الداخلي لدينا مع العملاء لتصميم أثاث يناسب مساحتهم وهوية علامتهم التجارية تمامًا. باستخدام برامج النمذجة ثلاثية الأبعاد، نتصور التصميم قبل تقطيع أي مواد."
                    }`}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
                <div className="md:w-1/3">
                  {/* <Image
                                        src="/images/crafting-process.jpg"
                                        alt="Crafting Process"
                                        width={400}
                                        height={300}
                                        className="rounded-xl shadow-lg"
                                    /> */}
                  Crafting Process Image
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-semibold mb-4 text-blue-700">
                    {`${
                      languageModal.language
                        ? "2. Precision Crafting"
                        : "2. الصياغة الدقيقة"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "Skilled artisans in our Dubai workshop handcraft each piece using a blend of traditional techniques and modern technology. We source only the finest materials from trusted suppliers."
                        : "في ورشة عملنا بدبي، يُبدع حرفيون مهرة كل قطعة يدويًا باستخدام مزيج من التقنيات التقليدية والتقنيات الحديثة. نحرص على اختيار أجود المواد من موردين موثوقين."
                    }`}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-8 items-center">
                <div className="md:w-1/3">
                  {/* <Image
                                        src="/images/quality-check.jpg"
                                        alt="Quality Check"
                                        width={400}
                                        height={300}
                                        className="rounded-xl shadow-lg"
                                    /> */}
                  Image related to Quality Check
                </div>
                <div className="md:w-2/3">
                  <h3 className="text-2xl font-semibold mb-4 text-blue-700">
                    {`${
                      languageModal.language
                        ? "3. Quality Assurance"
                        : "3. ضمان الجودة"
                    }`}
                  </h3>
                  <p className="text-gray-600">
                    {`${
                      languageModal.language
                        ? "Every piece undergoes rigorous testing for durability, stability, and finish quality. Our 5-point inspection process ensures only perfect products leave our facility."
                        : "تخضع كل قطعة لاختبارات صارمة لضمان المتانة والثبات وجودة التشطيب. تضمن عملية الفحص المكونة من خمس نقاط أن المنتجات المثالية فقط هي التي تخرج من منشأتنا."
                    }`}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-20">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-16">
              {`${
                languageModal.language
                  ? "Meet Our Leadership"
                  : "تعرف على قيادتنا"
              }`}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {languageModal.language ? (
                <>
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                      {/* <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={400}
                                        height={500}
                                        className="w-full h-64 object-cover"
                                    /> */}
                      Team Member Image
                      <div className="p-6">
                        <h3 className="text-xl font-semibold">{member.name}</h3>
                        <p className="text-blue-600 mb-2">{member.position}</p>
                        <p className="text-gray-600">{member.bio}</p>
                      </div>
                    </div>
                  ))}
                </>
              ) : (
                <>
                  {teamMembersAr.map((member) => (
                    <div
                      key={member.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                      {/* <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={400}
                                        height={500}
                                        className="w-full h-64 object-cover"
                                    /> */}
                      Team Member Image
                      <div className="p-6">
                        <h3 className="text-xl font-semibold">{member.name}</h3>
                        <p className="text-blue-600 mb-2">{member.position}</p>
                        <p className="text-gray-600">{member.bio}</p>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </section>

          {/* CTA Section */}
          <section className="bg-blue-700 text-white rounded-xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              {`${
                languageModal.language
                  ? "Ready to Transform Your Workspace?"
                  : "هل أنت مستعد لتحويل مساحة عملك؟"
              }`}
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              {`${
                languageModal.language
                  ? "Discover how OSLO Furnitures can elevate your office environment with our premium furniture solutions."
                  : "اكتشف كيف يمكن لأثاث OSLO أن يرتقي ببيئة مكتبك مع حلول الأثاث المتميزة لدينا."
              }`}
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="/contact"
                className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
              >
                {`${
                  languageModal.language ? "Contact Our Team" : "اتصل بفريقنا"
                }`}
              </a>
              <Link
                href="/root/products"
                className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition duration-300"
              >
                {`${
                  languageModal.language
                    ? "Visit Our Products"
                    : "تفضل بزيارة منتجاتنا"
                }`}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

const teamMembers = [
  {
    id: 1,
    name: "Ahmed Khalifa",
    position: "Founder & CEO",
    bio: "With 20 years in furniture design, Ahmed established OSLO to bring Scandinavian-inspired quality to Dubai's commercial spaces.",
    image: "/images/team-ceo.jpg",
  },
  {
    id: 2,
    name: "Sarah Al-Mansoori",
    position: "Head Designer",
    bio: "Sarah leads our design team, blending functional ergonomics with aesthetic excellence in every collection.",
    image: "/images/team-designer.jpg",
  },
  {
    id: 3,
    name: "Raj Patel",
    position: "Production Manager",
    bio: "Raj oversees our manufacturing process, ensuring each piece meets our exacting quality standards.",
    image: "/images/team-production.jpg",
  },
];
const teamMembersAr = [
  {
    id: 1,
    name: "احمد خليفة",
    position: "المؤسس والرئيس التنفيذي",
    bio: "بفضل خبرته الممتدة لعشرين عامًا في تصميم الأثاث، أسس أحمد شركة OSLO لجلب الجودة المستوحاة من الطراز الاسكندنافي إلى المساحات التجارية في دبي.",
    image: "/images/team-ceo.jpg",
  },
  {
    id: 2,
    name: "سارة المنصوري",
    position: "مصمم رئيسي",
    bio: "تتولى سارة قيادة فريق التصميم لدينا، حيث تجمع بين بيئة العمل العملية والتميز الجمالي في كل مجموعة.",
    image: "/images/team-designer.jpg",
  },
  {
    id: 3,
    name: "راج باتيل",
    position: "مدير الإنتاج",
    bio: "يشرف راج على عملية التصنيع لدينا، ويضمن أن كل قطعة تلبي معايير الجودة الصارمة لدينا.",
    image: "/images/team-production.jpg",
  },
];
