import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import AboutSnapshot from "@/components/AboutSnapshot";
import WhatWeOffer from "@/components/WhatWeOffer";
import Testimonials from "@/components/Testimonials";
import GalleryPreview from "@/components/GalleryPreview";
import EnrollmentCTA from "@/components/EnrollmentCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <AboutSnapshot />
        <WhatWeOffer />
        <Testimonials />
        <GalleryPreview />
        <EnrollmentCTA />
      </main>
      <Footer />
    </>
  );
}
