import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useAnimationFrame, useReducedMotion } from "framer-motion";
import {
  SiReact, SiPython, SiTailwindcss, SiJavascript,
  SiTensorflow, SiFastapi, SiVite, SiFramer
} from "react-icons/si";

const techStack = [
  { name: "React", icon: <SiReact size={24} />, color: "text-[#61DAFB]", glow: "hover:shadow-[#61DAFB]/10 hover:border-[#61DAFB]/30" },
  { name: "Python", icon: <SiPython size={24} />, color: "text-[#FFD43B]", glow: "hover:shadow-[#FFD43B]/10 hover:border-[#FFD43B]/30" },
  { name: "Tailwind", icon: <SiTailwindcss size={24} />, color: "text-[#06B6D4]", glow: "hover:shadow-[#06B6D4]/10 hover:border-[#06B6D4]/30" },
  { name: "JavaScript", icon: <SiJavascript size={24} />, color: "text-[#F7DF1E]", glow: "hover:shadow-[#F7DF1E]/10 hover:border-[#F7DF1E]/30" },
  { name: "TensorFlow", icon: <SiTensorflow size={24} />, color: "text-[#FF6F00]", glow: "hover:shadow-[#FF6F00]/10 hover:border-[#FF6F00]/30" },
  { name: "FastAPI", icon: <SiFastapi size={24} />, color: "text-[#009688]", glow: "hover:shadow-[#009688]/10 hover:border-[#009688]/30" },
  { name: "Vite", icon: <SiVite size={24} />, color: "text-[#646CFF]", glow: "hover:shadow-[#646CFF]/10 hover:border-[#646CFF]/30" },
  { name: "Framer", icon: <SiFramer size={24} />, color: "text-white", glow: "hover:shadow-white/10 hover:border-white/30" },
];

const TechCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const trackRef = useRef(null);
  const x = useMotionValue(0);
  const setWidthRef = useRef(0);

  // Duplicate the array to ensure perfect, gapless infinite looping
  const marqueeItems = [...techStack, ...techStack, ...techStack];

  useEffect(() => {
    if (trackRef.current) {
      // Width of a single copy of the tech stack (one third of the tripled track)
      setWidthRef.current = trackRef.current.scrollWidth / 3;
    }
  }, []);

  const speedPxPerSecond = 55;

  // Manual, per-frame drive of the x motion value — no CSS @keyframes, and
  // pausing is just "stop advancing", so resuming is instant and jump-free.
  useAnimationFrame((_, delta) => {
    if (reduceMotion || isPaused || !setWidthRef.current) return;
    let next = x.get() - (speedPxPerSecond * delta) / 1000;
    if (next <= -setWidthRef.current) {
      next += setWidthRef.current;
    }
    x.set(next);
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden py-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Premium Edge Fades (Masking Gradients) */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030303] via-[#030303]/70 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030303] via-[#030303]/70 to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <motion.div
        ref={trackRef}
        className="flex gap-4 w-max px-2"
        style={{ x, perspective: 1000 }}
      >
        {marqueeItems.map((tech, index) => (
          <motion.div
            key={`${tech.name}-${index}`}
            whileHover={reduceMotion ? undefined : { y: -5, scale: 1.06, rotateX: 8 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            style={{ transformStyle: "preserve-3d" }}
            className={`relative flex items-center gap-3 px-5 py-3 rounded-2xl bg-zinc-950/40 border border-white/5 backdrop-blur-md shadow-lg group overflow-hidden transition-colors duration-300 hover:bg-zinc-900/60 ${tech.glow}`}
          >
            {/* Periodic diagonal light sweep, staggered per chip, driven by
                Framer Motion's own animate/repeat (no CSS keyframes) */}
            {!reduceMotion && (
              <motion.div
                className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] pointer-events-none"
                initial={{ x: "-120%", opacity: 0 }}
                animate={{ x: "220%", opacity: [0, 0.5, 0.5, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 3.6,
                  ease: "easeInOut",
                  delay: (index % techStack.length) * 0.35,
                }}
              />
            )}

            {/* Dynamic Colored Icon */}
            <div className={`transition-transform duration-300 group-hover:scale-110 ${tech.color}`}>
              {tech.icon}
            </div>

            {/* Typography */}
            <span className="font-mono text-[11px] font-bold tracking-widest text-slate-400 group-hover:text-white transition-colors duration-300">
              {tech.name}
            </span>

            {/* Absolute Glass Reflection Highlight */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none" />
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default TechCarousel;