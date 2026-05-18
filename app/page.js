import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
// import NewsletterSection from "@/components/home/Newsletter";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

export default function Home() {
  return (
   <div>
    <Navbar />
    <Hero />
    <FeaturedCollection />
    <WhyChooseUs />
    {/* <NewsletterSection />  */}
    <Footer />
   </div>
  );
}
