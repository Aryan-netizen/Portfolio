"use client";

import React from "react";
import { Code2, Globe, Send, Mail, Camera, ArrowUpRight, Phone } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] pt-24 pb-12 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Column 1: Brand */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-black tracking-tighter text-white mb-6 uppercase">
              ARYAN GARG.
            </h2>
            <p className="text-white/40 text-lg max-w-sm mb-8 leading-relaxed">
              Building Interactive Systems — From Browser to Server. Engineering the future of Web & Systems.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Globe, href: "https://www.linkedin.com/in/aryan-garg-558478324/" },
                { icon: Code2, href: "https://github.com/Aryan-netizen" },
                { icon: Mail, href: "mailto:gargaryan12122005@gmail.com" },
                { icon: Camera, href: "#" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-8">
              Explore
            </h3>
            <ul className="space-y-4">
              {["About", "Services", "Journey", "Projects"].map((link, i) => (
                <li key={i}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 hover:text-accent transition-colors duration-300 flex items-center gap-1 group">
                    {link}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest text-sm mb-8">
              Let&apos;s Talk
            </h3>
            <div className="space-y-4">
              <a 
                href="mailto:gargaryan12122005@gmail.com" 
                className="text-white/40 hover:text-accent transition-colors duration-300 flex items-center gap-2 group"
              >
                <Mail className="w-4 h-4" />
                gargaryan12122005@gmail.com
              </a>
              <p className="text-white/40 flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +91 98556-95826
              </p>
            </div>
            <p className="text-white/20 text-sm mt-8 uppercase font-bold tracking-tighter">
              Open to frontend engineering roles & creative collaborations.
            </p>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-sm font-medium">
            © 2026 ARYAN GARG. Built with intention and modern technology.
          </p>
          <button 
            onClick={scrollToTop}
            className="text-white/40 hover:text-white transition-colors duration-300 flex items-center gap-2 uppercase tracking-widest text-xs font-black"
          >
            Back to top
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4 rotate-[-45deg]" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
