import React from "react";
import { motion } from "framer-motion";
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
  // Duplicate the array to ensure perfect, gapless infinite looping
  const marqueeItems = [...techStack, ...techStack, ...techStack];

  return (
    <div className="relative w-full overflow-hidden py-4 select-none">
      
      {/* Premium Edge Fades (Masking Gradients) */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#030303] via-[#030303]/70 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#030303] via-[#030303]/70 to-transparent z-10 pointer-events-none" />

      {/* Infinite Scrolling Track */}
      <motion.div 
        className="flex gap-4 w-max px-2"
        animate={{ x: ["0%", "-33.333%"] }}
        transition={{
          ease: "linear",
          duration: 25,
          repeat: Infinity,
        }}
      >
        {marqueeItems.map((tech, index) => (
          <div
            key={`${tech.name}-${index}`}
            className={`flex items-center gap-3 px-5 py-3 rounded-2xl bg-zinc-950/40 border border-white/5 backdrop-blur-md shadow-lg group transition-all duration-300 hover:-translate-y-0.5 hover:bg-zinc-900/60 ${tech.glow}`}
          >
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
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TechCarousel;