import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layout, Database, Brain, Terminal, Sparkles, ShieldCheck, Circle } from "lucide-react";

const About = () => {
  const [active, setActive] = useState(0);

  const skills = [
    {
      title: "Frontend Developer",
      fileName: "frontend.tsx",
      tag: "UI/UX & 3D Interaction",
      stack: "React, Framer Motion, Tailwind",
      lines: [
        "Crafting immersive, high-fidelity interfaces",
        "with React & Framer Motion.",
        "",
        "Focused on motion-driven storytelling and",
        "pixel-perfect responsiveness across devices.",
      ],
      icon: <Layout className="w-4 h-4" />,
      accent: "blue",
    },
    {
      title: "Backend & DevOps",
      fileName: "devops.config",
      tag: "Node, DevOps & Cloud",
      stack: "Node.js, CI/CD, Monitoring",
      lines: [
        "Building scalable architectures and",
        "automated deployment pipelines.",
        "",
        "Experienced in real-time monitoring dashboards",
        "and secure API integration.",
      ],
      icon: <Database className="w-4 h-4" />,
      accent: "emerald",
    },
    {
      title: "AI & Intelligence",
      fileName: "ai_model.py",
      tag: "ML & Generative AI",
      stack: "CNN, Gemini API, PyTorch",
      lines: [
        "Developing AI-powered systems, from CNN-based",
        "Skin Disease Detection to Gemini-integrated",
        "conversational agents.",
        "",
        "Where machine intelligence meets real product.",
      ],
      icon: <Brain className="w-4 h-4" />,
      accent: "purple",
    },
  ];

  const accentClasses = {
    blue: {
      text: "text-blue-400",
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      activeBorder: "border-blue-400",
      glow: "bg-blue-500/10",
    },
    emerald: {
      text: "text-emerald-400",
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      activeBorder: "border-emerald-400",
      glow: "bg-emerald-500/10",
    },
    purple: {
      text: "text-purple-400",
      bg: "bg-purple-500/10",
      border: "border-purple-500/30",
      activeBorder: "border-purple-400",
      glow: "bg-purple-500/10",
    },
  };

  const current = skills[active];
  const c = accentClasses[current.accent];

  return (
    <section className="pb-8 pt-6 px-6 relative z-10 max-w-7xl mx-auto overflow-hidden bg-[#030303]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
        @keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
        .cursor-blink { animation: blink 1s step-end infinite; }
      `}</style>

      {/* Entire section slides in as one complete block, left to right */}
      <motion.div
        initial={{ opacity: 0, x: -160 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Intro Section */}
        <div className="mb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div>
            <div className="flex items-center gap-2 text-emerald-500 font-['JetBrains_Mono'] text-xs mb-4">
              <Terminal className="w-4 h-4" />
              <span className="tracking-[0.4em] uppercase">Tech Stack & Vision</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-tight font-['Space_Grotesk']">
              Engineering with <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400">
                Precision.
              </span>
            </h2>
          </div>

          <div className="relative p-8 rounded-[2rem] border border-white/10 bg-white/[0.02] backdrop-blur-3xl shadow-2xl">
            <Sparkles className="absolute -top-4 -right-4 text-emerald-400 w-8 h-8 opacity-50" />
            <p className="text-slate-300 text-lg leading-relaxed font-medium">
              Building the next generation of web applications where{" "}
              <span className="text-white underline decoration-blue-500/50">intelligence meets interface</span>.
              I bridge the gap between complex backend logic and immersive frontend experiences, utilizing AI to
              speed up deployment and enhance user interaction.
            </p>
          </div>
        </div>

        {/* IDE-style skill explorer */}
        <div className="flex flex-col md:flex-row rounded-[2.5rem] overflow-hidden border border-white/10 bg-zinc-950/40 backdrop-blur-3xl shadow-2xl h-auto md:h-[560px]">
          {/* File tab rail */}
          <div className="w-full md:w-64 flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-r border-white/5 bg-black/40 shrink-0">
            {skills.map((s, i) => {
              const sc = accentClasses[s.accent];
              const isActive = active === i;
              return (
                <button
                  key={s.fileName}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-3 px-6 py-5 font-['JetBrains_Mono'] text-xs whitespace-nowrap border-l-2 transition-all duration-300 ${
                    isActive
                      ? `${sc.text} ${sc.bg} ${sc.activeBorder}`
                      : "text-slate-600 border-transparent hover:text-slate-300 hover:bg-white/[0.02]"
                  }`}
                >
                  {s.icon}
                  {s.fileName}
                  {isActive && <Circle className="w-1.5 h-1.5 fill-current ml-1" />}
                </button>
              );
            })}
          </div>

          {/* Editor pane */}
          <div className="flex-1 relative p-10 md:p-14 overflow-hidden">
            <div
              className={`absolute -top-20 -right-20 w-72 h-72 blur-[110px] rounded-full pointer-events-none transition-colors duration-700 ${c.glow}`}
            />

            <div className="relative z-10 font-['JetBrains_Mono'] text-[10px] text-slate-600 mb-8 flex items-center gap-2">
              <span>src</span>
              <span className="text-slate-700">/</span>
              <span>skills</span>
              <span className="text-slate-700">/</span>
              <span className={c.text}>{current.fileName}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative z-10"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className={`p-3 rounded-2xl border ${c.border} ${c.bg}`}>{current.icon}</div>
                  <h3 className="text-2xl md:text-4xl font-black text-white tracking-tight font-['Space_Grotesk']">
                    {current.title}
                  </h3>
                </div>

                <div className="font-['JetBrains_Mono'] text-sm leading-loose">
                  <div className="flex gap-4 text-slate-600">
                    <span className="select-none w-5 text-right shrink-0">1</span>
                    <span>/**</span>
                  </div>
                  {current.lines.map((line, i) => (
                    <div key={i} className="flex gap-4">
                      <span className="text-slate-700 select-none w-5 text-right shrink-0">{i + 2}</span>
                      <span className={line ? "text-slate-400" : "text-transparent"}>{line || "."}</span>
                    </div>
                  ))}
                  <div className="flex gap-4 text-slate-600">
                    <span className="select-none w-5 text-right shrink-0">{current.lines.length + 2}</span>
                    <span>
                      */ <span className="cursor-blink text-emerald-400">▍</span>
                    </span>
                  </div>
                </div>

                <div
                  className={`mt-8 inline-flex items-center gap-2 font-['JetBrains_Mono'] text-[10px] px-4 py-2 rounded-full border ${c.border} ${c.bg} ${c.text} uppercase tracking-widest`}
                >
                  <ShieldCheck size={12} /> {current.tag}
                </div>

                <p className="mt-4 font-['JetBrains_Mono'] text-[11px] text-slate-600">
                  <span className="text-purple-400">@stack</span> {current.stack}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;