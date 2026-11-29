import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, ArrowUpRight, Sparkles } from "lucide-react";

const experiences = [
  {
    id: "systems-limited",
    period: "2026 — Present",
    role: "Frontend Developer Intern",
    company: "Systems Limited",
    isCurrent: true,
    accent: "emerald",
    leftGradient:
      "linear-gradient(125deg, #030303 18%, #064e3b 58%, #10b981 100%)",
    borderColor: "rgba(16, 185, 129, 0.45)",
    glowShadow: "0 0 40px -12px rgba(16, 185, 129, 0.25)",
    description:
      "Learning and strengthening core frontend fundamentals at Systems Limited—clearing concepts across HTML, CSS, JavaScript, and React while building hands-on mini-apps for every topic covered.",
    highlights: ["HTML & CSS", "JavaScript & React", "Topic-Based Mini Apps"],
    logFile: "systems-limited.status",
    logCommand: "tail -f ~/logs/systems-limited.status",
    feedback:
      "[ACTIVE_INTERNSHIP] Focused on clearing core frontend concepts in HTML, CSS, JavaScript, and React at Systems Limited—learning each topic and immediately building practical mini-apps to reinforce it.",
    author: "Frontend Learning Track",
    org: "Systems Limited",
  },
  {
    id: "ascend-bpo",
    period: "Completed Internship",
    role: "DevOps Intern",
    company: "Ascend BPO Services",
    isCurrent: false,
    accent: "teal",
    leftGradient:
      "linear-gradient(125deg, #030303 18%, #134e4a 58%, #14b8a6 100%)",
    borderColor: "rgba(20, 184, 166, 0.35)",
    glowShadow: "0 0 40px -12px rgba(20, 184, 166, 0.18)",
    description:
      "Engineered an automated IVR system with a custom backend demo and architected a real-time React Flow monitoring dashboard that significantly streamlined internal backend demonstrations.",
    highlights: ["DevOps Infrastructure", "React Flow", "IVR Automation"],
    logFile: "ascend-feedback.log",
    logCommand: "cat ~/logs/ascend-feedback.log",
    feedback:
      "Moazzam and his team's implementation of the IVR system and the React Flow dashboard significantly streamlined our backend demonstrations.",
    author: "DevOps Team Lead",
    org: "Ascend BPO Services",
  },
];

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-5 py-3 border-b border-white/5 bg-black/40">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-slate-400 tracking-wider">
      {tab}
    </span>
    <span className="w-10" />
  </div>
);

const Testimonials = () => {
  const [activeId, setActiveId] = useState(experiences[0].id);
  const activeExp =
    experiences.find((item) => item.id === activeId) || experiences[0];

  const quoteRef = useRef(null);
  const inView = useInView(quoteRef, { once: true, margin: "-80px" });
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (!inView) return;
    setTyped("");
    let i = 0;
    const full = activeExp.feedback;
    const interval = setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) clearInterval(interval);
    }, 14);
    return () => clearInterval(interval);
  }, [inView, activeExp]);

  return (
    <section className="pt-2 pb-12 px-6 max-w-6xl mx-auto relative z-10 bg-[#030303]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-end infinite; }
      `}</style>

      {/* Ambient Emerald Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-emerald-500/5 blur-[160px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-start md:items-center mb-8 md:text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-emerald-400 font-['JetBrains_Mono'] text-[10px] mb-2.5 tracking-[0.35em] uppercase bg-emerald-500/5 border border-emerald-500/15 px-4 py-1.5 rounded-full backdrop-blur-md"
        >
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>Career Timeline // Archive_02</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-black text-white tracking-tight font-['Space_Grotesk']"
        >
          Work{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 italic font-serif">
            Experience.
          </span>
        </motion.h2>
      </div>

      {/* Split Pill Cards Stack */}
      <div className="space-y-4 mb-6">
        {experiences.map((exp, idx) => {
          const isSelected = exp.id === activeId;
          return (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              onClick={() => setActiveId(exp.id)}
              className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch cursor-pointer group"
            >
              {/* LEFT PILL CARD: Period, Role, Company with Sweeping Gradient */}
              <div
                style={{
                  background: exp.leftGradient,
                  borderColor: isSelected
                    ? exp.borderColor
                    : "rgba(255,255,255,0.08)",
                  boxShadow: isSelected ? exp.glowShadow : "none",
                }}
                className="lg:col-span-5 relative rounded-[2.25rem] p-7 md:p-8 border transition-all duration-500 flex flex-col justify-between overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-white/[0.06] pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
                  <span className="font-['JetBrains_Mono'] text-xs text-slate-300/90 tracking-wide">
                    {exp.period}
                  </span>

                  {exp.isCurrent ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/50 border border-emerald-400/40 text-emerald-300 font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      Active
                    </span>
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  )}
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl md:text-[1.75rem] font-bold text-white tracking-tight leading-snug mb-1.5 font-['Space_Grotesk']">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-medium text-emerald-100/80 font-['JetBrains_Mono']">
                    {exp.company}
                  </p>
                </div>
              </div>

              {/* RIGHT PILL CARD: Outlined Description & Tech/Focus Tags */}
              <div
                style={{
                  borderColor: isSelected
                    ? exp.borderColor
                    : "rgba(255,255,255,0.1)",
                }}
                className="lg:col-span-7 rounded-[2.25rem] p-7 md:p-8 bg-zinc-950/70 backdrop-blur-2xl border transition-all duration-500 flex flex-col justify-between group-hover:bg-zinc-950/90"
              >
                <p className="text-slate-300 text-sm md:text-[15px] leading-relaxed mb-5">
                  {exp.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/5">
                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/10 text-slate-300 font-['JetBrains_Mono'] text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="font-['JetBrains_Mono'] text-[10px] text-emerald-400/80 uppercase tracking-widest">
                    {isSelected ? "● Viewing Log" : "Click for Log"}
                  </span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dynamic Terminal Log / Endorsement Bar */}
      <motion.div
        ref={quoteRef}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-[2rem] bg-zinc-950/80 border border-emerald-500/20 backdrop-blur-3xl overflow-hidden shadow-2xl"
      >
        <WindowChrome tab={`~/logs/${activeExp.logFile}`} />

        <div className="p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="font-['JetBrains_Mono'] text-sm flex-1">
            <p className="text-emerald-400 text-xs mb-2 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>$ {activeExp.logCommand}</span>
            </p>
            <p className="text-slate-200 text-sm md:text-base leading-relaxed italic">
              "{typed}"
              <span className="cursor-blink text-emerald-400 not-italic">▍</span>
            </p>
          </div>

          <div className="shrink-0 md:text-right font-['JetBrains_Mono'] text-[11px] text-slate-400 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 space-y-1">
            <p className="text-emerald-400 font-semibold">{activeExp.author}</p>
            <p className="text-slate-500">{activeExp.org}</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;