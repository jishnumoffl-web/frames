import CollectionsSection from "@/components/Collection";
import ContactSection from "@/components/Contact";
import Footer from "@/components/Footer";
import HeroSection from "@/components/Hero";
import Navbar from "@/components/Navbar";
import TrendingSection from "@/components/Products";
import ProductShowcase from "@/components/Showcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import Image from "next/image";

export default function Home() {
  return (
   <>
   {/* <Navbar/> */}
   <HeroSection/>
   <ProductShowcase/>
   <CollectionsSection/>
   <TrendingSection/>
   {/* <ContactSection/> */}
   <Footer/>
   {/* <WhyChooseUs/> */}
   </>
  );
}
