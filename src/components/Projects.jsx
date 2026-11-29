import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  DatabaseZap,
  ArrowRight,
  ExternalLink,
  ShoppingBag,
  Terminal,
  Activity,
  Zap,
  Brain,
  GitBranch,
} from "lucide-react";

const slugify = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const projectHub = [
  {
    id: "project-ai-skin-disease-detection",
    title: "AI Skin Disease Detection",
    status: "FINAL YEAR PROJECT",
    type: "Deep Learning (MobileNet / CNN)",
    desc: "An AI-assisted clinical screening and doctor recommendation system using a trained image classification model paired with a modern web interface and backend.",
    tech: ["TensorFlow", "MobileNet", "Python", "React", "PostgreSQL"],
    bgGradient: "from-emerald-500/[0.11] via-teal-500/[0.03] to-transparent",
    icon: <Bot className="w-7 h-7 text-emerald-400" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-60 w-20">
        <div className="w-full h-1 bg-emerald-400/50 rounded-full animate-pulse" />
        <div className="w-3/4 h-1 bg-teal-300/25 rounded-full" />
      </div>
    ),
    hoverBorder: "hover:border-emerald-400/35 shadow-emerald-950/20",
    accent: "text-emerald-400",
    github:
      "https://github.com/moazzamlaptop0-beep/complete-FYP-AI-Based-Skin-Disease-Detection-Doctor-Recommendation-.git",
  },
  {
    id: "project-automated-ivr-dashboard",
    title: "Automated IVR & Dashboard",
    status: "DEVOPS INTERNSHIP",
    type: "Backend Automation & Telemetry",
    desc: "Engineered an automated IVR system with a custom backend demo and a real-time React Flow dashboard for visualizing service workflows and backend metrics.",
    tech: ["React Flow", "Node.js", "API", "DevOps"],
    bgGradient: "from-teal-500/[0.11] via-emerald-500/[0.03] to-transparent",
    icon: <Activity className="w-7 h-7 text-teal-300" />,
    dataVisual: (
      <div className="flex gap-1 items-center opacity-60 h-4">
        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
        <div className="w-8 h-[2px] bg-emerald-400/35" />
        <div className="w-2 h-2 bg-teal-300/60 rounded-full" />
      </div>
    ),
    hoverBorder: "hover:border-teal-400/35 shadow-teal-950/20",
    accent: "text-teal-300",
    github: "https://github.com/moazzamlaptop0-beep/IVR-work-flow-frontend-",
  },
  {
    id: "project-filo-clone-shopify-store",
    title: "Filo Clone - Shopify Store",
    status: "PRODUCTION UI",
    type: "E-Commerce Architecture",
    desc: "A modern fashion storefront built with React and motion transitions, focusing on responsive layout rhythm, interactive UI states, and clean component structure.",
    tech: ["React", "Vite", "Framer Motion", "Tailwind CSS"],
    bgGradient: "from-emerald-400/[0.09] via-transparent to-transparent",
    icon: <ShoppingBag className="w-7 h-7 text-emerald-400" />,
    dataVisual: (
      <div className="flex gap-1 items-end h-4 opacity-60">
        {[2, 4, 3, 5].map((h, i) => (
          <div
            key={i}
            className="w-1 bg-emerald-400/45 rounded-full animate-bounce"
            style={{ height: `${h * 3.5}px`, animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    ),
    hoverBorder: "hover:border-emerald-400/35 shadow-emerald-950/20",
    accent: "text-emerald-400",
    github: "https://github.com/moazzamlaptop0-beep/filo-clone-react",
    live: "https://filo-clone-react.vercel.app/",
  },
  {
    id: "project-amazon-sales-analytics",
    title: "Amazon Sales Analytics",
    status: "DATA ANALYSIS",
    type: "ML & Exploratory Analytics",
    desc: "Performed exploratory data analysis, visualization, and machine learning modeling on large-scale Amazon sales data to uncover revenue and rating patterns.",
    tech: ["NumPy", "Pandas", "Scikit-Learn", "XGBoost"],
    bgGradient: "from-teal-400/[0.10] via-transparent to-transparent",
    icon: <DatabaseZap className="w-7 h-7 text-teal-300" />,
    dataVisual: (
      <div className="flex items-center gap-2 opacity-65">
        <div className="w-2.5 h-2.5 rounded-full border border-emerald-400 animate-ping" />
        <span className="text-[8px] font-['JetBrains_Mono'] text-emerald-300">
          ANALYTICS
        </span>
      </div>
    ),
    hoverBorder: "hover:border-teal-400/35 shadow-teal-950/20",
    accent: "text-teal-300",
    github: "https://github.com/moazzamlaptop0-beep/amazon",
  },
  {
    id: "project-nike-storefront-ui",
    title: "Nike Storefront UI",
    status: "UI/UX SHOWCASE",
    type: "Modern Frontend",
    desc: "A bold, responsive Nike-inspired web storefront crafted with custom typography, visual showcase sections, and smooth frontend interactions.",
    tech: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    bgGradient: "from-emerald-500/[0.10] via-transparent to-transparent",
    icon: <Zap className="w-7 h-7 text-emerald-400" />,
    dataVisual: (
      <div className="flex items-center gap-1 opacity-60">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    ),
    hoverBorder: "hover:border-emerald-400/35 shadow-emerald-950/20",
    accent: "text-emerald-400",
    github: "https://github.com/moazzamlaptop0-beep/nike-website",
    live: "https://nike-website-tan.vercel.app/",
  },
  {
    id: "project-psychology-ai-expert-system",
    title: "Psychology AI Expert System",
    status: "AI CHATBOT",
    type: "LLM & Streamlit",
    desc: "An interactive psychology study and guidance assistant powered by the Gemini API and Streamlit for structured, context-aware conversational responses.",
    tech: ["Python", "Streamlit", "Gemini API", "LLM"],
    bgGradient: "from-teal-500/[0.10] via-transparent to-transparent",
    icon: <Brain className="w-7 h-7 text-teal-300" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-60 w-16">
        <div className="w-3/4 h-1 bg-emerald-400/50 rounded-full self-start animate-pulse" />
        <div className="w-full h-1 bg-teal-300/25 rounded-full self-end" />
        <div className="w-5/6 h-1 bg-emerald-400/35 rounded-full self-start" />
      </div>
    ),
    hoverBorder: "hover:border-teal-400/35 shadow-teal-950/20",
    accent: "text-teal-300",
    github: "https://github.com/moazzamlaptop0-beep/psychology-chatbot",
    live: "https://psychology-chatbot1.streamlit.app/",
  },
];

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-black/50 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-zinc-400 tracking-wider truncate max-w-[65%]">
      {tab}
    </span>
    <span className="w-10" />
  </div>
);

const Projects = () => {
  const [focusedId, setFocusedId] = useState(null);

  useEffect(() => {
    let timer;
    const triggerFocus = (id) => {
      if (!id) return;
      setFocusedId(id);
      clearTimeout(timer);
      timer = setTimeout(() => {
        setFocusedId((prev) => (prev === id ? null : prev));
      }, 1600);
    };

    const onCustomFocus = (e) => {
      triggerFocus(e.detail?.id);
    };

    const onHashChange = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId) triggerFocus(hashId);
    };

    window.addEventListener("portfolio:focus-project", onCustomFocus);
    window.addEventListener("hashchange", onHashChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("portfolio:focus-project", onCustomFocus);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <section
      id="projects"
      className="-mt-4 md:-mt-6 pt-1 pb-20 px-6 max-w-6xl mx-auto relative z-10 bg-[#030303] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-emerald-500/[0.05] blur-[150px] pointer-events-none -z-10"
      />

      <div>
        {/* Header */}
        <div className="mb-8 p-8 md:p-10 border border-white/[0.08] rounded-[2.25rem] bg-[#09090b]/90 relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-emerald-400 font-['JetBrains_Mono'] text-[10px] tracking-[0.32em] uppercase bg-emerald-500/[0.06] border border-emerald-500/20 px-3.5 py-1.5 rounded-full">
                <Terminal className="w-3.5 h-3.5" />
                <span>Project Repository // 2026_V1</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight leading-none font-['Space_Grotesk']">
                Intelligence{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 italic font-serif pr-1">
                  Hub.
                </span>
              </h2>
            </div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://github.com/moazzamlaptop0-beep"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/[0.1] bg-white/[0.03] text-white font-['JetBrains_Mono'] font-semibold hover:bg-emerald-400 hover:text-[#030303] hover:border-emerald-400 transition-all duration-300"
            >
              <span className="text-xs uppercase tracking-widest">
                <span className="text-emerald-400 group-hover:text-[#030303]">
                  $
                </span>{" "}
                git clone --all
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {projectHub.map((project, index) => {
            const isFocused = focusedId === project.id;
            return (
              <div
                key={project.id || index}
                id={project.id}
                className={`scroll-mt-24 relative rounded-[2rem] border bg-[#09090b]/90 overflow-hidden group transition-all duration-300 hover:-translate-y-0.5 shadow-2xl ${
                  isFocused
                    ? "border-emerald-400 ring-2 ring-emerald-400/40 shadow-emerald-500/20"
                    : `border-white/[0.08] ${project.hoverBorder}`
                }`}
              >
                <WindowChrome tab={`~/projects/${slugify(project.title)}`} />

                <div
                  className={`relative h-44 overflow-hidden bg-zinc-950/60 bg-gradient-to-br ${project.bgGradient}`}
                >
                  <div className="absolute inset-x-6 top-6 flex justify-between items-start z-20">
                    <div className="p-4 bg-black/50 backdrop-blur-xl rounded-2xl border border-white/[0.09] shadow-xl group-hover:scale-105 transition-transform duration-300">
                      {project.icon}
                    </div>

                    <div className="flex flex-col items-end gap-2.5">
                      <span className="flex items-center gap-1.5 text-[9px] font-['JetBrains_Mono'] font-semibold text-zinc-300 bg-black/50 px-3.5 py-1.5 rounded-full border border-white/[0.08] tracking-widest uppercase">
                        <GitBranch className="w-3 h-3 text-emerald-400" />
                        {slugify(project.status)}
                      </span>
                      {project.dataVisual}
                    </div>
                  </div>
                </div>

                <div className="p-7 md:p-8 pt-5 relative z-30 flex flex-col justify-between">
                  <div>
                    <div className="mb-4">
                      <h3 className="text-2xl md:text-3xl font-black text-white mb-1.5 tracking-tight group-hover:text-emerald-300 transition-colors duration-300 font-['Space_Grotesk']">
                        {project.title}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] font-['JetBrains_Mono']">
                        <span
                          className={`font-semibold uppercase tracking-widest ${project.accent}`}
                        >
                          {project.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-7 pt-5 border-t border-white/[0.06]">
                      {project.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/[0.03] border border-white/[0.08] rounded-full text-[10px] font-['JetBrains_Mono'] text-zinc-300 group-hover:border-emerald-400/30 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-3.5 px-4 bg-white/[0.04] border border-white/[0.1] rounded-xl text-zinc-200 text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-white hover:text-[#030303] transition-all flex items-center justify-center gap-2"
                      >
                        <span className="text-emerald-400">$</span> git clone{" "}
                        <ExternalLink size={12} />
                      </a>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3.5 px-4 bg-emerald-500/15 border border-emerald-400/40 rounded-xl text-emerald-300 text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-emerald-400 hover:text-[#030303] transition-all flex items-center justify-center gap-2"
                        >
                          <span>open live</span> <ArrowRight size={12} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;