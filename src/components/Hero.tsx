"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ReactiveText } from "./ReactiveText";

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col justify-center items-start px-6 md:px-24">
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden"
        >
          <h1 className="text-[12vw] sm:text-6xl md:text-8xl lg:text-9xl font-black font-serif uppercase leading-[0.9] tracking-tighter silver-gradient-text">
            <ReactiveText text="Engineering" /><br />
            <ReactiveText text="Systems" /><br />
            <span className="silver-gradient-text opacity-50">
              <ReactiveText text="That Scale." />
            </span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 overflow-hidden"
        >
          <h2 className="text-2xl md:text-4xl font-light text-[var(--off-white)] max-w-2xl">
            Designing experiences that matter. <br />
            <span className="text-[var(--foreground)] font-medium font-serif">M. Lok Narayan</span> — AI-Enhanced Full Stack Developer.
          </h2>
          <div className="mt-12 flex flex-col sm:flex-row gap-6">
            <Link 
              href="/resume"
              className="group flex items-center justify-center gap-3 px-8 py-4 bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--off-white)] transition-colors duration-300 uppercase tracking-widest text-xs font-semibold"
            >
              View Curriculum Vitae
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            
            <a 
              href="/resume.pdf"
              download="M_Lok_Narayan_Resume.pdf"
              className="group flex items-center justify-center gap-3 px-8 py-4 border border-[var(--deep-red)] text-[var(--off-white)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all duration-300 uppercase tracking-widest text-xs"
            >
              Download Resume
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:opacity-100 transition-transform duration-300 rotate-90 group-hover:translate-y-1" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 left-6 md:left-24"
        >
          <p className="text-sm tracking-[0.2em] uppercase text-[var(--off-white)]">Scroll to explore</p>
          <div className="w-[1px] h-12 bg-[var(--deep-red)] mt-4 origin-top animate-pulse"></div>
        </motion.div>
      </div>

      {/* CSS for text-stroke since Tailwind doesn't have it natively without config */}
      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 2px var(--accent-red);
          color: transparent;
        }
      `}</style>
    </section>
  );
}
