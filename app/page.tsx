"use client";

import { useRef } from "react";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import TagScroll from "@/components/TagScroll";
import AboutMeSplit from "@/components/AboutMeSplit";
import ServicesGrid from "@/components/ServicesGrid";
import JourneyTimeline from "@/components/JourneyTimeline";
import Courses from "@/components/Courses";
import Footer from "@/components/Footer";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <main className="bg-[#0d0d0d] text-white min-h-screen">
      {/* Hero Scroll System */}
      <div ref={heroRef} style={{ position: "relative", height: "2000vh" }}>
        <ScrollyCanvas heroRef={heroRef} />
        <Overlay heroRef={heroRef} />
      </div>

      {/* Additional Content Sections */}
      <div className="relative z-10 bg-[#0d0d0d]">
        <div id="about">
          <TagScroll />
          <AboutMeSplit />
        </div>
        <div id="services">
          <ServicesGrid />
        </div>
        <div id="journey">
          <JourneyTimeline />
        </div>
        <div id="projects">
          <Courses />
        </div>
        <Footer />
      </div>
    </main>
  );
}
