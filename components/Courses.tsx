"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Cpu, Layout, Code2, Monitor, Globe } from "lucide-react";

const projects = [
  {
    title: "Browser OS Simulation",
    badges: ["Complex UI"],
    platform: "React.js",
    icon: <Monitor className="w-4 h-4" />,
    description: "Modular desktop environment with draggable windows and file system simulation."
  },
  {
    title: "Social Media Dashboard",
    badges: ["Interactive", "Data"],
    platform: "Vite + React",
    icon: <Globe className="w-4 h-4" />,
    description: "Real-time analytics dashboard with complex data visualizations and dark mode support."
  },
  {
    title: "Ankur Warikoo Portfolio",
    badges: ["GSAP", "Premium"],
    platform: "React.js",
    icon: <Layout className="w-4 h-4" />,
    description: "High-end course portfolio with complex animations and smooth transitions."
  },
  {
    title: "Amazon Frontend Clone",
    badges: ["Responsive"],
    platform: "React.js",
    icon: <Globe className="w-4 h-4" />,
    description: "Scalable e-commerce interface focusing on component-driven development."
  },
  {
    title: "Interactive Dashboards",
    badges: ["UI/UX"],
    platform: "Vite + React",
    icon: <Layout className="w-4 h-4" />,
    description: "Data-heavy interactive visualizations with modern state management."
  },
  {
    title: "Full Stack Task System",
    badges: ["In Progress"],
    platform: "Node + Express",
    icon: <Code2 className="w-4 h-4" />,
    description: "Robust task management backend with secure RESTful endpoints."
  },
];

export default function Projects() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#0d0d0d] border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-8">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              Featured Projects
            </h2>
            <p className="text-white/40 text-lg md:text-xl max-w-xl text-balance">
              Building the next generation of web applications and intelligent systems.
            </p>
          </div>
          <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-accent hover:text-white transition-all duration-300 flex items-center gap-2 group w-fit">
            View Github
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="bg-[#111111] border border-white/10 rounded-3xl overflow-hidden group hover:border-white/20 transition-all duration-500"
            >
              <div className="p-8 h-full flex flex-col">
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.badges.map((badge, bi) => (
                    <span 
                      key={bi} 
                      className="px-3 py-1 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-full flex items-center gap-1.5"
                    >
                      {project.icon}
                      {badge}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-white/40 mb-auto leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                    <span className="text-white/40 text-sm font-bold uppercase tracking-widest">
                      {project.platform}
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
