"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useEffect } from "react";

const ReactiveLetter = ({ children }: { children: React.ReactNode }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Spring config for tactile, snappy reaction
  const springX = useSpring(x, { stiffness: 400, damping: 25 });
  const springY = useSpring(y, { stiffness: 400, damping: 25 });

  useEffect(() => {
    const handleMove = (e: MouseEvent | TouchEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      let clientX, clientY;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      
      const distanceX = clientX - centerX;
      const distanceY = clientY - centerY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);
      
      // The radius in which letters react
      const maxDistance = 150; 
      
      if (distance < maxDistance) {
        const pushFactor = (maxDistance - distance) / maxDistance;
        const pushX = (distanceX / distance) * pushFactor * -30; 
        const pushY = (distanceY / distance) * pushFactor * -30;
        
        x.set(pushX);
        y.set(pushY);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const handleEnd = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("touchmove", handleMove);
    window.addEventListener("touchstart", handleMove);
    window.addEventListener("touchend", handleEnd);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchstart", handleMove);
      window.removeEventListener("touchend", handleEnd);
    };
  }, [x, y]);

  return (
    <motion.span
      ref={ref}
      style={{ x: springX, y: springY, display: "inline-block" }}
      className="inline-block transition-colors duration-300 hover:text-[var(--foreground)]"
    >
      {children === " " ? "\u00A0" : children}
    </motion.span>
  );
};

export const ReactiveText = ({ text, className }: { text: string, className?: string }) => {
  return (
    <span className={`inline-flex flex-wrap ${className}`}>
      {text.split("").map((char, i) => (
        <ReactiveLetter key={i}>
          {char}
        </ReactiveLetter>
      ))}
    </span>
  );
};
