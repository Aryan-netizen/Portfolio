"use client";

import React from "react";

const tags = [
  "MERN Stack Developer",
  "Full Stack Developer",
  "React Developer",
  "Node.js Developer",
  "MongoDB",
  "Express.js",
  "JavaScript Enthusiast",
  "Frontend Developer",
  "Backend Developer",
  "REST API Developer",
  "Open Source Learner",
  "Tech Student",
  "BTech CSE",
  "Tailwind CSS",
  "Responsive Web Design",
  "Git & GitHub",
  "Problem Solver",
  "Fresher Developer",
  "Web App Builder",
  "Continuous Learner",
];

export default function TagScroll() {
  return (
    <section className="bg-[#111111] py-12 overflow-hidden border-y border-white/5">
      {/* Row 1: Scrolling Left */}
      <div className="flex whitespace-nowrap mb-6">
        <div className="flex animate-marquee-left gap-4 pr-4">
          {[...tags, ...tags].map((tag, i) => (
            <span
              key={i}
              className="text-white font-medium border border-white/20 rounded-full px-6 py-2 text-sm md:text-base hover:border-accent hover:text-accent transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Scrolling Right */}
      <div className="flex whitespace-nowrap">
        <div className="flex animate-marquee-right gap-4 pr-4">
          {[...tags, ...tags].map((tag, i) => (
            <span
              key={i}
              className="text-white font-medium border border-white/20 rounded-full px-6 py-2 text-sm md:text-base hover:border-accent hover:text-accent transition-colors duration-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
