"use client";

import React from "react";
import { motion } from "framer-motion";
import { 
  Monitor, 
  Server, 
  Cpu, 
  Layers, 
  Workflow, 
  LayoutGrid 
} from "lucide-react";

const services = [
  {
    title: "Frontend Development",
    description: "Building interactive, high-performance UIs using React.js, Tailwind CSS, and GSAP for smooth animations.",
    icon: Monitor,
  },
  {
    title: "Backend Development",
    description: "Developing robust server-side logic and RESTful APIs using Node.js and Express for scalable applications.",
    icon: Server,
  },
  {
    title: "API Development",
    description: "Designing and implementing high-performance RESTful APIs to power complex web applications.",
    icon: Server,
  },
  {
    title: "UI/UX Implementation",
    description: "Transforming designs into pixel-perfect, responsive web interfaces with a focus on user experience.",
    icon: LayoutGrid,
  },
  {
    title: "Full Stack Architecture",
    description: "Designing end-to-end systems with seamless data flow between frontend, backend, and databases.",
    icon: Layers,
  },
  {
    title: "System Simulation",
    description: "Creating complex browser-based environments and state-heavy applications with modular architectures.",
    icon: Workflow,
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/5">
      <div className="text-center mb-16 md:mb-24">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          Core Expertise
        </h2>
        <p className="text-white/40 text-lg md:text-xl max-w-2xl mx-auto">
          Solving complex problems with modern technology and creative engineering.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -4, borderColor: "rgba(255, 255, 255, 0.3)" }}
            className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-8 transition-all duration-300 group"
          >
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <service.icon className="text-accent w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">
              {service.title}
            </h3>
            <p className="text-white/60 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
