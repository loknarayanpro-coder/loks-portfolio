"use client";

import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, MouseEvent } from "react";
import Image from "next/image";

export default function Philosophy() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // 3D Parallax Animation setup
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 400, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 400, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleEnd = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-32 px-6 md:px-24 bg-transparent text-[var(--foreground)]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
        
        <div className="md:w-5/12 flex flex-col h-full">
          <div>
            <h2 className="text-sm tracking-[0.2em] uppercase text-[var(--accent-gold)] mb-6">01. Philosophy</h2>
            <h3 className="text-4xl md:text-5xl font-light leading-tight font-serif silver-gradient-text mb-16 pb-2">
              I don&apos;t just write code.<br />
              I design <span className="italic font-normal text-[var(--foreground)] opacity-70">ecosystems</span>.
            </h3>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative w-full aspect-[4/5] mt-8 md:mt-0"
            style={{ perspective: 1000 }}
            onMouseMove={handleMove}
            onMouseLeave={handleEnd}
            onTouchMove={handleMove}
            onTouchStart={handleMove}
            onTouchEnd={handleEnd}
          >
            <motion.div 
              style={{ rotateX, rotateY }}
              className="w-full h-full relative overflow-hidden bg-black rounded-lg shadow-2xl transition-shadow duration-500 hover:shadow-white/5"
            >
              <Image 
                src="/profile.jpg" 
                alt="M. Lok Narayan Portrait" 
                fill
                className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000 opacity-90 hover:opacity-100 scale-[1.05]"
                quality={100}
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="md:w-7/12 flex flex-col justify-center md:pl-12" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl font-light text-[var(--foreground)] opacity-90 leading-relaxed mt-12 md:mt-0 space-y-6 md:space-y-10"
          >
            <p>
              The most powerful software is the one that disappears into the background, leaving only a seamless experience. 
              As an AI-Enhanced Full Stack Developer, my goal is to bridge the gap between complex backend logic and beautiful, 
              intuitive human interaction.
            </p>
            <p>
              I leverage the latest in artificial intelligence to accelerate development, ensuring that what takes others weeks, 
              I can architect in days—without sacrificing precision. I believe in the &quot;Vibe Coder&quot; philosophy: understanding both the engineering constraints and the aesthetic potential of every product.
            </p>
            <div className="h-[1px] w-full bg-[var(--deep-red)] my-8" />
            <div className="flex flex-col md:flex-row gap-12 text-sm uppercase tracking-widest font-semibold text-[var(--off-white)]">
              <div className="flex flex-col gap-3">
                <span className="text-[var(--accent-gold)]">Mindset</span>
                <span className="font-light">Problem Solver</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-[var(--accent-gold)]">Approach</span>
                <span className="font-light">Mobile First</span>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-[var(--accent-gold)]">Focus</span>
                <span className="font-light">Performance</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
