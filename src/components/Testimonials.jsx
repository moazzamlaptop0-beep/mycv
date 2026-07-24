import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, FolderGit2 } from "lucide-react";

const experience = {
  company: "Ascend BPO Services",
  role: "DevOps Intern",
  period: "Internship Period",
  fileName: "ascend-bpo.tsx",
  achievements: [
    "Engineered an automated IVR system with a custom backend demo.",
    "Architected a real-time React Flow dashboard for backend metrics.",
  ],
  stack: ["DevOps Infrastructure", "React Flow", "Backend Architecture", "Workflow Automation"],
  feedback:
    "Moazzam and his team's implementation of the IVR system and the React Flow dashboard significantly streamlined our backend demonstrations.",
  author: "DevOps Team Lead",
  org: "Ascend BPO Services",
};

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/5 bg-black/30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-slate-500 tracking-wider">{tab}</span>
    <span className="w-10" />
  </div>
);

const Testimonials = () => {
  const quoteRef = useRef(null);
  const inView = useInView(quoteRef, { once: true, margin: "-100px" });
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const full = experience.feedback;
    const interval = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(interval);
    }, 16);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <section className="pt-8 pb-24 px-6 max-w-7xl mx-auto relative z-10 bg-[#030303]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-end infinite; }
      `}</style>

      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-emerald-400 font-['JetBrains_Mono'] text-[10px] mb-4 tracking-[0.4em] uppercase bg-emerald-500/5 border border-emerald-500/10 px-4 py-1.5 rounded-full backdrop-blur-md"
        >
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>Professional Validation // Archive_01</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black text-white tracking-tighter font-['Space_Grotesk']"
        >
          Industry{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 italic font-serif">
            Impact.
          </span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* 1. Experience — rendered as an open editor tab */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 rounded-[2.5rem] bg-zinc-950/40 border border-white/5 backdrop-blur-3xl overflow-hidden group shadow-2xl hover:border-emerald-500/20 hover:shadow-emerald-500/5 transition-all duration-500"
        >
          <WindowChrome tab={`~/experience/${experience.fileName}`} />

          <div className="p-8 md:p-10">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
              <div>
                <h3 className="text-3xl font-black text-white tracking-tight mb-2.5 group-hover:text-emerald-400 transition-colors duration-300 font-['Space_Grotesk']">
                  {experience.company}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-400 font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest border border-emerald-500/20 shadow-inner">
                    {experience.role}
                  </span>
                  <span className="text-slate-500 font-['JetBrains_Mono'] text-[10px] tracking-wider">
                    // {experience.period}
                  </span>
                </div>
              </div>
              <div className="p-3 bg-zinc-900/50 rounded-2xl border border-white/5 text-emerald-500/70 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300">
                <FolderGit2 className="w-5 h-5" />
              </div>
            </div>

            {/* diff-styled achievements */}
            <div className="font-['JetBrains_Mono'] text-sm space-y-3 mb-10 bg-black/30 rounded-2xl p-6 border border-white/5">
              {experience.achievements.map((a, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-emerald-600 select-none">+</span>
                  <span className="text-slate-300 leading-relaxed">{a}</span>
                </div>
              ))}
            </div>

            {/* import-styled stack tags */}
            <div className="font-['JetBrains_Mono'] text-xs text-slate-500 pt-6 border-t border-white/5 leading-relaxed">
              <span className="text-purple-400">import</span> {"{ "}
              {experience.stack.map((t, i) => (
                <span key={t}>
                  <span className="text-blue-400">{t}</span>
                  {i < experience.stack.length - 1 ? ", " : ""}
                </span>
              ))}
              {" }"} <span className="text-purple-400">from</span>{" "}
              <span className="text-emerald-400">'ascend-bpo'</span>;
            </div>
          </div>
        </motion.div>

        {/* 2. Testimonial — rendered as a terminal reading a log file */}
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative rounded-[2.5rem] bg-zinc-950/60 border border-emerald-500/20 backdrop-blur-3xl overflow-hidden group shadow-2xl shadow-emerald-950/10 hover:border-emerald-500/40 transition-all duration-500 flex flex-col"
        >
          <WindowChrome tab="~/feedback.log" />

          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none transition-all duration-700 group-hover:bg-emerald-500/15" />

          <div className="relative z-10 p-8 md:p-10 flex-1 flex flex-col justify-between">
            <div className="font-['JetBrains_Mono'] text-sm">
              <p className="text-emerald-500 mb-5">
                <span className="text-slate-500">$</span> cat feedback.log
              </p>
              <p className="text-slate-200 text-base leading-relaxed italic">
                {typed}
                <span className="cursor-blink text-emerald-400 not-italic">▍</span>
              </p>
            </div>

            <div className="pt-6 mt-10 border-t border-white/5 font-['JetBrains_Mono'] text-[10px] text-slate-500 space-y-1.5">
              <p>
                <span className="text-purple-400">Reviewed-by:</span> {experience.author}
              </p>
              <p>
                <span className="text-purple-400">Org:</span> {experience.org}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;