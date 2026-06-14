"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { projects } from "@/data/projects";

export default function SelectedWork() {
  return (
    <section className="py-32 px-6 md:px-24 bg-transparent text-[var(--foreground)]">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-[var(--soft-black)] pb-10">
          <div>
            <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-6">02. Selected Work</h2>
            <h3 className="text-4xl md:text-6xl font-light font-serif silver-gradient-text pb-2">Case Studies</h3>
          </div>
          <p className="text-[var(--foreground)] opacity-80 mt-6 md:mt-0 text-sm tracking-widest uppercase">
            Engineering Excellence
          </p>
        </div>

        <div className="flex flex-col">
          {projects.map((project, index) => {
            const isExternal = !!(project as any).externalLink;
            const href = isExternal ? (project as any).externalLink : `/work/${project.slug}`;
            
            const CardContent = (
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.02, x: 10, backgroundColor: "var(--soft-black)" }}
                whileTap={{ scale: 0.98 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ type: "spring", stiffness: 400, damping: 25, delay: index * 0.05 }}
                className="group border-b border-[var(--soft-black)] transition-all duration-300 py-12 px-6 rounded-lg flex flex-col md:flex-row md:items-center justify-between cursor-pointer"
              >
                <div className="md:w-1/3 mb-6 md:mb-0">
                  <span className="text-xs tracking-widest text-[var(--off-white)] opacity-80 uppercase block mb-2">{project.category}</span>
                  <h4 className="text-3xl md:text-4xl font-medium group-hover:text-[var(--accent-gold)] transition-colors duration-500 font-heading">
                    {project.title}
                  </h4>
                </div>
                
                <div className="md:w-1/3 mb-6 md:mb-0">
                  <p className="text-[var(--foreground)] opacity-90 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>
                
                <div className="md:w-1/4 flex flex-col md:items-end">
                  <p className="text-sm text-[var(--off-white)] opacity-80 uppercase tracking-widest mb-4">{project.tech}</p>
                  <motion.div 
                    whileHover={{ rotate: 45, scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 500, damping: 15 }}
                    className="w-12 h-12 rounded-full border border-[var(--soft-black)] flex items-center justify-center group-hover:bg-[var(--accent-red)] group-hover:text-[var(--background)] transition-colors duration-500"
                  >
                    <ArrowUpRight className="w-5 h-5 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            );

            return isExternal ? (
              <a href={href} target="_blank" rel="noopener noreferrer" key={index}>
                {CardContent}
              </a>
            ) : (
              <Link href={href} key={index}>
                {CardContent}
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
