"use client";

import React from "react";
import { motion } from "framer-motion";

const timelineData = [
  {
    year: "2024",
    title: "Chitkara University CSE",
    description: "Started B.E. in Computer Science with a core focus on Full Stack Development and Problem Solving.",
  },
  {
    year: "2024",
    title: "Creative Portfolio Project",
    description: "Built a GSAP-powered portfolio site, mastering smooth transitions and interactive UI engineering.",
  },
  {
    year: "2024",
    title: "Amazon Frontend Clone",
    description: "Developed a scalable e-commerce interface with React, focusing on component-driven architecture.",
  },
  {
    year: "2025",
    title: "Advanced Web Architectures",
    description: "Explored scalable frontend patterns and complex state management in enterprise-grade applications.",
  },
  {
    year: "2025",
    title: "Browser OS Environment",
    description: "Engineered a complex desktop-in-browser simulation with window management and simulated file systems.",
  },
  {
    year: "Future",
    title: "Full Stack Mastery",
    description: "Scaling systems, mastering backend architectures, and solving high-impact engineering problems.",
  },
];

export default function JourneyTimeline() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0d0d0d] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
            The Journey
          </h2>
          <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto">
            From learning the basics to building complex hardware-software systems.
          </p>
        </div>

        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-white/10 hidden md:block" />

          <div className="space-y-16 md:space-y-24">
            {timelineData.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className={`flex flex-col md:flex-row items-center justify-between w-full ${
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Content Side */}
                <div className="w-full md:w-[45%] mb-8 md:mb-0">
                  <div className={`p-8 bg-[#1a1a1a] border border-white/10 rounded-2xl relative ${
                    i % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}>
                    <span className="text-accent font-black text-2xl mb-2 block">
                      {item.year}
                    </span>
                    <h3 className="text-2xl font-bold mb-4 tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Dot in the middle */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-[#0d0d0d] z-10" />

                {/* Empty Side for alignment */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
