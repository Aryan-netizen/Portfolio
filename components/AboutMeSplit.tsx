"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface StatProps {
  value: number;
  suffix: string;
  label: string;
}


function StatItem({ value, suffix, label }: StatProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { stiffness: 50, damping: 20 });
  const displayValue = useTransform(spring, (current) => {
    // For CGPA, we want one decimal place if it's 9.3
    if (label === "Current CGPA") {
      return current.toFixed(1);
    }
    return Math.floor(current).toString();
  });

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <div ref={ref} className="flex flex-col mb-8 md:mb-12">
      <div className="flex items-baseline">
        <motion.span className="text-6xl md:text-8xl font-black text-white tracking-tighter">
          {displayValue}
        </motion.span>
        <span className="text-4xl md:text-5xl font-black text-accent">{suffix}</span>
      </div>
      <span className="text-white/40 uppercase tracking-widest font-bold text-sm mt-2">
        {label}
      </span>
    </div>
  );
}

export default function AboutMeSplit() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-16 md:gap-24">
        {/* LEFT: Stats */}
        <div className="flex flex-col justify-center">
          <StatItem value={9.3} suffix="" label="Current CGPA" />
          <StatItem value={4} suffix="+" label="Major Projects" />
          <StatItem value={10} suffix="+" label="Tech Tools" />
          <StatItem value={2028} suffix="" label="Expected Grad" />
        </div>

        {/* RIGHT: Story */}
        <div className="flex flex-col justify-center">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight mb-8"
          >
            Engineering the Future of{"\n"}
            <span className="text-accent">Web & Systems</span>
          </motion.h2>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6 text-white/70 text-lg md:text-xl leading-relaxed"
          >
            <p>
              I am a frontend-focused developer with a deep passion for building interactive web applications and complex browser-based systems. Currently pursuing my Bachelor of Engineering in Computer Science at Chitkara University, I specialize in Full Stack Development with a focus on modern, scalable architectures.
            </p>
            <p>
              My journey is defined by a blend of software engineering and interactive design. From building a full-featured browser-based desktop environment in React to developing scalable e-commerce interfaces, I thrive on pushing the boundaries of what&apos;s possible in the browser.
            </p>
            <p>
              I believe in clean UI, interactive user experiences, and robust system design. Whether I&apos;m implementing complex animations with GSAP or optimizing backend REST APIs, my goal is always the same: <span className="text-white font-bold italic">Build technology that feels alive and serves a purpose.</span>
            </p>
            <p>
              I am constantly learning, currently strengthening my problem-solving abilities and exploring the latest in full stack development to build products that matter.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
