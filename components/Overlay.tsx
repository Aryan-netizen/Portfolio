"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface OverlayProps {
  heroRef: React.RefObject<HTMLDivElement | null>;
}

export default function Overlay({ heroRef }: OverlayProps) {
  // CRITICAL: Use the shared heroRef from props to sync with ScrollyCanvas
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });

  // PHASE 1 — Ghost watermark (progress 0.00–0.28)
  const p1Opacity = useTransform(scrollYProgress, [0, 0.1, 0.18, 0.28], [1, 1, 1, 0]);
  
  // PHASE 2 — Name intro block (progress 0.28–0.52)
  const p2Opacity = useTransform(scrollYProgress, [0.28, 0.38, 0.44, 0.52], [0, 1, 1, 0]);
  const p2Y = useTransform(scrollYProgress, [0.28, 0.52], [60, -60]);

  // PHASE 3 — Role statement (progress 0.52–0.78)
  const p3Opacity = useTransform(scrollYProgress, [0.52, 0.62, 0.70, 0.78], [0, 1, 1, 0]);
  const p3Y = useTransform(scrollYProgress, [0.52, 0.78], [40, -40]);

  // PHASE 4 — Main headline (progress 0.78–1.00)
  const p4Opacity = useTransform(scrollYProgress, [0.78, 0.88, 0.96, 1.00], [0, 1, 1, 0]);
  const p4Y = useTransform(scrollYProgress, [0.78, 1.00], [40, -40]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 flex items-center justify-center">
      {/* PHASE 1: Ghost Watermark */}
      <motion.div
        style={{ 
          opacity: p1Opacity, 
          willChange: "opacity, transform" 
        }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <h2 
          className="text-white/10 font-[900] text-center" 
          style={{ fontSize: "clamp(5rem, 15vw, 14rem)", letterSpacing: "-0.03em" }}
        >
          Aryan Garg.
        </h2>
      </motion.div>

      {/* PHASE 2: Name Intro Block */}
      <motion.div
        style={{ 
          opacity: p2Opacity, 
          y: p2Y, 
          willChange: "opacity, transform" 
        }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <span className="text-accent font-medium tracking-wider uppercase mb-2 text-sm md:text-base">
          I Build Frontend, Backend & Systems
        </span>
        <h1 
          className="text-white font-[800] leading-none mb-4"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)", letterSpacing: "-0.04em" }}
        >
          ARYAN GARG.
        </h1>
        <span className="text-white/60 font-medium tracking-tight text-lg md:text-xl">
          Chitkara University · Full Stack Specialization
        </span>
      </motion.div>

      {/* PHASE 3: Role Statement */}
      <motion.div
        style={{ 
          opacity: p3Opacity, 
          y: p3Y,
          willChange: "opacity, transform" 
        }}
        className="absolute inset-0 flex items-center justify-center text-center px-6"
      >
        <h2 
          className="text-white font-[700] leading-tight whitespace-pre-line"
          style={{ fontSize: "clamp(2.5rem, 7vw, 7rem)", letterSpacing: "-0.03em" }}
        >
          Full Stack Developer &{"\n"}Creative Engineer.
        </h2>
      </motion.div>

      {/* PHASE 4: Main Headline */}
      <motion.div
        style={{ 
          opacity: p4Opacity, 
          y: p4Y,
          willChange: "opacity, transform" 
        }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
      >
        <h2 
          className="text-white font-[700] leading-tight mb-8"
          style={{ fontSize: "clamp(2rem, 5.5vw, 5.5rem)", letterSpacing: "-0.03em" }}
        >
          Building Interactive Systems —{"\n"}From Browser to Server.
        </h2>
        <p className="text-white/60 font-medium tracking-tight text-lg md:text-2xl">
          React · Node.js · Express · 9.3 CGPA
        </p>
      </motion.div>
    </div>
  );
}
