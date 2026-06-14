"use client";

import { motion } from "framer-motion";

const mastery = [
  {
    area: "Full Stack Architecture",
    description: "Designing robust, scalable systems using modern frameworks and ensuring seamless data flow from database to client.",
    level: "Advanced"
  },
  {
    area: "Visual & UI Design",
    description: "Translating brand identities into digital experiences with precision poster designing and web aesthetics.",
    level: "Advanced"
  },
  {
    area: "AI Tool Integration",
    description: "Leveraging artificial intelligence to automate workflows, analyze data, and create dynamic user interfaces.",
    level: "Advanced"
  }
];

export default function TechnicalMastery() {
  return (
    <section className="py-32 px-6 md:px-24 bg-transparent text-[var(--foreground)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        <div className="md:w-1/3">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-6">03. Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-light leading-tight font-serif silver-gradient-text sticky top-32 pb-2">
            Technical<br />Mastery.
          </h3>
        </div>

        <div className="md:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {mastery.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.04, y: -8, boxShadow: "0px 10px 30px rgba(0,0,0,0.8)" }}
              whileTap={{ scale: 0.98 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20, delay: index * 0.05 }}
              className={`p-10 border border-[var(--deep-red)] ${index === 2 ? 'md:col-span-2' : ''} hover:border-[var(--accent-red)] bg-[var(--soft-black)] rounded-xl transition-all duration-500 cursor-crosshair`}
            >
              <div className="flex justify-between items-start mb-8">
                <h4 className="text-xl font-medium font-heading">{item.area}</h4>
                <span className="text-[10px] uppercase tracking-widest px-3 py-1 border border-[var(--accent-red)] text-[var(--accent-red)] rounded-full">
                  {item.level}
                </span>
              </div>
              <p className="text-[var(--foreground)] opacity-80 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
