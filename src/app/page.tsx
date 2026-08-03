"use client";

import LoadingScreen from "@/components/ui/LoadingScreen";
import ScrollProgress from "@/components/ui/ScrollProgress";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Marquee from "@/components/ui/Marquee";
import Programs from "@/components/sections/Programs";
import WhyUs from "@/components/sections/WhyUs";
import Trainers from "@/components/sections/Trainers";
import Transformations from "@/components/sections/Transformations";
import Membership from "@/components/sections/Membership";
import Testimonials from "@/components/sections/Testimonials";
import Facility from "@/components/sections/Facility";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <SmoothScroll>
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <Marquee />
          <Programs />
          <WhyUs />
          <Trainers />
          <Transformations />
          <Membership />
          <Testimonials />
          <Facility />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
