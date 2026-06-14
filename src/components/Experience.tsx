"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    year: "Expected 08/2028",
    title: "B.E. Computer Science Engineering",
    company: "Velammal Institute of Technology",
    description: "Building the theoretical foundation for advanced computing, algorithms, and system architecture."
  },
  {
    year: "02/2026 - 04/2026",
    title: "Software Engineering Intern",
    company: "Infosys Technologies",
    description: "Collaborated with cross-functional teams to design RESTful APIs, troubleshoot code, and integrate third-party services. Resolved complex product issues through rigorous consumer testing."
  },
  {
    year: "Ongoing",
    title: "Certifications & Mastery",
    company: "Independent",
    description: "Full Stack Developer, NCAT, Python Development, Vibe Coding, and Advanced Canva Design. Continuously expanding my technical arsenal."
  }
];

export default function Experience() {
  return (
    <section className="py-32 px-6 md:px-24 bg-transparent text-[var(--foreground)] relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
        
        <div className="md:w-1/3">
          <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-6">04. Timeline</h2>
          <h3 className="text-4xl md:text-5xl font-light leading-tight font-serif silver-gradient-text sticky top-32 pb-2">
            Experience &<br />Evolution.
          </h3>
        </div>

        <div className="md:w-2/3">
          <div className="relative border-l border-[var(--soft-black)] pl-8 md:pl-12 ml-4 md:ml-0">
            {timeline.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="mb-16 relative"
              >
                {/* Timeline Dot */}
                <div className="absolute w-3 h-3 bg-[var(--accent-gold)] rounded-full -left-[38px] md:-left-[54px] top-2 shadow-[0_0_10px_rgba(255,215,0,0.5)]"></div>
                
                <span className="text-xs tracking-widest text-[var(--off-white)] opacity-80 uppercase block mb-3">{item.year}</span>
                <h4 className="text-2xl font-medium font-heading mb-1 text-[var(--accent-gold)]">{item.title}</h4>
                <h5 className="text-sm text-[var(--off-white)] uppercase tracking-wider mb-4">{item.company}</h5>
                <p className="text-[var(--foreground)] opacity-90 font-light leading-relaxed max-w-xl">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
