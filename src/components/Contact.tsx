"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Contact() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-between px-6 md:px-24 bg-transparent text-[var(--foreground)] pt-32 pb-12">
      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-center items-start">
        
        <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-8">05. Connect</h2>
        
        <motion.a 
          href="https://www.linkedin.com/in/lok-narayan-m-610a463b6"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05, x: 20 }}
          whileTap={{ scale: 0.95 }}
          viewport={{ once: true }}
          className="group flex items-center gap-6 md:gap-12 cursor-pointer"
        >
          <h3 className="text-5xl md:text-8xl lg:text-9xl font-light tracking-tighter font-serif silver-gradient-text pb-4 transition-transform duration-500 group-hover:scale-105 origin-left">
            Let&apos;s Build.
          </h3>
          <motion.div 
            whileHover={{ rotate: 90, scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="w-16 h-16 md:w-32 md:h-32 rounded-full bg-white flex items-center justify-center transition-all duration-500 overflow-hidden"
          >
            <ArrowRight className="w-8 h-8 md:w-16 md:h-16 text-black translate-x-0 md:-translate-x-12 opacity-100 md:opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500" />
          </motion.div>
        </motion.a>
        
        <p className="mt-12 text-[var(--foreground)] opacity-80 font-light max-w-md">
          Open to roles in Full Stack Development, UI/UX Engineering, and innovative AI integrations.
        </p>

      </div>

      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row justify-between items-center mt-24 border-t border-[var(--deep-red)] pt-8 text-xs tracking-widest uppercase text-[var(--foreground)] opacity-70">
        <p>© {new Date().getFullYear()} M. LOK NARAYAN</p>
        <div className="flex gap-8 mt-4 md:mt-0">
          <a href="https://linkedin.com/in/lok-narayan-m-610a463b6" target="_blank" rel="noreferrer" className="hover:text-[var(--off-white)] transition-colors duration-300">
            LinkedIn
          </a>
          <a href="mailto:loknarayanpro@gmail.com" className="hover:text-[var(--off-white)] transition-colors duration-300">
            Email
          </a>
        </div>
      </div>
    </section>
  );
}
