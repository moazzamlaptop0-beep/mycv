import React, { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, ArrowUpRight, Sparkles } from "lucide-react";

const SHARED_CARD_THEME = {
  leftGradient:
    "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
  borderColor: "rgba(4, 120, 87, 0.65)",
  glowShadow: "0 16px 36px -10px rgba(6, 78, 59, 0.28)",
};

const experiences = [
  {
    id: "systems-limited",
    period: "2026 — Present",
    role: "Frontend Developer Intern",
    company: "Systems Limited",
    isCurrent: true,
    ...SHARED_CARD_THEME,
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
    ...SHARED_CARD_THEME,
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
  <div className="flex items-center justify-between px-5 py-3 border-b border-white/60 bg-white/40 backdrop-blur-sm">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-600/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/85" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-[#4A4843] font-semibold tracking-wider">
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
    <section
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full pt-8 pb-16 px-4 sm:px-6 relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-end infinite; }
      `}</style>

      {/* Ambient Warm Stone & Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-emerald-700/[0.08] blur-[150px] rounded-full pointer-events-none -z-10"
      />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-start md:items-center mb-9 md:text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-emerald-950 font-['JetBrains_Mono'] font-bold text-[10px] mb-3 tracking-[0.28em] uppercase bg-[#FAF8F3]/65 border border-white/80 px-4 py-1.5 rounded-full backdrop-blur-md shadow-2xs"
          >
            <Terminal className="w-3.5 h-3.5 text-[#FF5A36]" />
            <span>Career Timeline // Archive_02</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-6xl font-black text-[#141413] tracking-tight font-['Space_Grotesk']"
          >
            Work{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 italic font-serif">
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
                {/* LEFT PILL CARD: Period, Role, Company */}
                <div
                  style={{
                    background: exp.leftGradient,
                    borderColor: isSelected
                      ? exp.borderColor
                      : "rgba(255, 255, 255, 0.18)",
                    boxShadow: isSelected
                      ? exp.glowShadow
                      : "0 10px 28px -12px rgba(6, 78, 59, 0.22)",
                  }}
                  className={`lg:col-span-5 relative rounded-[2rem] p-7 md:p-8 border transition-all duration-500 flex flex-col justify-between overflow-hidden text-[#FAF8F3] opacity-100 ${
                    isSelected ? "scale-[1.005]" : ""
                  }`}
                >
                  {/* Subtle Top Specular Edge */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-black/35 via-transparent to-white/[0.1] pointer-events-none"
                  />

                  <div className="relative z-10 flex items-center justify-between gap-2 mb-5">
                    <span className="font-['JetBrains_Mono'] text-xs text-[#E7E4DD]/85 tracking-wide">
                      {exp.period}
                    </span>

                    {exp.isCurrent ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-black/40 border border-emerald-400/35 text-emerald-200 font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-widest backdrop-blur-sm">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-80" />
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#FF5A36]" />
                        </span>
                        Active
                      </span>
                    ) : (
                      <ArrowUpRight className="w-4 h-4 text-[#E7E4DD]/75 group-hover:text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    )}
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-[1.75rem] font-bold text-[#FAF8F3] tracking-tight leading-snug mb-1.5 font-['Space_Grotesk']">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-300/95 font-['JetBrains_Mono']">
                      {exp.company}
                    </p>
                  </div>
                </div>

                {/* RIGHT PILL CARD: Frosted Glass Description & Tags */}
                <div
                  className={`lg:col-span-7 rounded-[2rem] p-7 md:p-8 backdrop-blur-md border transition-all duration-500 flex flex-col justify-between ${
                    isSelected
                      ? "bg-[#FAF8F3]/72 border-emerald-800/40 shadow-[0_14px_34px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]"
                      : "bg-[#FAF8F3]/48 border-white/75 group-hover:bg-[#FAF8F3]/68 shadow-[0_8px_28px_rgba(6,24,18,0.05),inset_0_1px_0_rgba(255,255,255,0.75)]"
                  }`}
                >
                  <p className="text-[#2A2926] text-sm md:text-[15px] leading-relaxed mb-5 font-medium">
                    {exp.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#141413]/10">
                    <div className="flex flex-wrap gap-2">
                      {exp.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-white/70 border border-white/85 text-[#141413] font-['JetBrains_Mono'] font-semibold text-[11px] shadow-2xs group-hover:border-emerald-900/20 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 font-['JetBrains_Mono'] font-bold text-[10px] uppercase tracking-widest transition-colors ${
                        isSelected
                          ? "text-emerald-900"
                          : "text-[#5C5952] group-hover:text-emerald-900"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected
                            ? "bg-[#FF5A36]"
                            : "bg-[#5C5952]/50 group-hover:bg-[#FF5A36]"
                        }`}
                      />
                      <span>{isSelected ? "Viewing Log" : "Click for Log"}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic Frosted Glass Terminal Log / Endorsement Bar */}
        <motion.div
          ref={quoteRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-[2rem] bg-[#FAF8F3]/55 border border-white/75 backdrop-blur-md overflow-hidden shadow-[0_16px_40px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          <WindowChrome tab={`~/logs/${activeExp.logFile}`} />

          <div className="p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="font-['JetBrains_Mono'] text-sm flex-1">
              <p className="text-emerald-900 font-bold text-xs mb-2 flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5A36]" />
                <span>
                  <span className="text-[#FF5A36]">$</span>{" "}
                  {activeExp.logCommand}
                </span>
              </p>
              <p className="text-[#141413] text-sm md:text-base leading-relaxed italic font-medium">
                &ldquo;{typed}&rdquo;
                <span className="cursor-blink text-[#FF5A36] font-bold not-italic ml-0.5">
                  ▍
                </span>
              </p>
            </div>

            <div className="shrink-0 md:text-right font-['JetBrains_Mono'] text-[11px] text-[#4A4843] border-t md:border-t-0 md:border-l border-[#141413]/12 pt-4 md:pt-0 md:pl-6 space-y-1">
              <p className="text-emerald-900 font-bold">{activeExp.author}</p>
              <p className="text-[#5C5952] font-medium">{activeExp.org}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;