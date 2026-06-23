import Navbar from "@/components/Navbar";
import ImageSlider from "@/components/ImageSlider";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/featuredProducts";

export default function Home() {

  const slides = [
    {
      url: "/assets/sliders/slider1.jpg",
      title: "OSLO OFFICE FURNITURE"
    },
    {
      url: "/assets/sliders/slider2.jpg",
      title: "NEW WORKSTATIONS",
    },
    {
      url: "/assets/sliders/slider3.jpg",
      title: "MODERN OFFICE DESIGNS",
    }
  ]

  return (
    <div >
      <Navbar />
      <ImageSlider
        slides={slides}
      />
      <Categories />
      <FeaturedProducts />
    </div>
  );
}
