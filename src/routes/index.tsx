import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import ProductsSection from "@/components/ProductsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import MapSection from "@/components/MapSection";
import FooterSection from "@/components/FooterSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Woodcraft Furniture – Premium Handcrafted Furniture in Kannur" },
      { name: "description", content: "Discover handcrafted wooden furniture in Kannur, Kerala. Sofas, beds, dining tables & custom furniture. Free home delivery. Visit our showroom today." },
      { property: "og:title", content: "Woodcraft Furniture – Premium Handcrafted Furniture in Kannur" },
      { property: "og:description", content: "Discover handcrafted wooden furniture in Kannur, Kerala. Sofas, beds, dining tables & custom furniture." },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <ProductsSection />
      <WhyChooseUs />
      <TestimonialsSection />
      <CtaSection />
      <MapSection />
      <FooterSection />
    </div>
  );
}
