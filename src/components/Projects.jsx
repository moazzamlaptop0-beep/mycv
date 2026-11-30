import React, { useState, useEffect } from "react";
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
    bgGradient: "from-emerald-800/[0.08] via-[#FAF8F3]/70 to-transparent",
    icon: <Bot className="w-7 h-7 text-emerald-800" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-75 w-20">
        <div className="w-full h-1 bg-emerald-800/60 rounded-full" />
        <div className="w-3/4 h-1 bg-[#141413]/25 rounded-full" />
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-emerald-800",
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
    bgGradient: "from-teal-800/[0.08] via-[#FAF8F3]/70 to-transparent",
    icon: <Activity className="w-7 h-7 text-teal-800" />,
    dataVisual: (
      <div className="flex gap-1 items-center opacity-75 h-4">
        <div className="w-2 h-2 bg-emerald-800 rounded-full" />
        <div className="w-8 h-[2px] bg-emerald-800/40" />
        <div className="w-2 h-2 bg-[#141413]/55 rounded-full" />
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-teal-800",
    github: "https://github.com/moazzamlaptop0-beep/IVR-work-flow-frontend-",
  },
  {
    id: "project-filo-clone-shopify-store",
    title: "Filo Clone - Shopify Store",
    status: "PRODUCTION UI",
    type: "E-Commerce Architecture",
    desc: "A modern fashion storefront built with React and motion transitions, focusing on responsive layout rhythm, interactive UI states, and clean component structure.",
    tech: ["React", "Vite", "Framer Motion", "Tailwind CSS"],
    bgGradient: "from-emerald-800/[0.07] via-[#FAF8F3]/70 to-transparent",
    icon: <ShoppingBag className="w-7 h-7 text-emerald-800" />,
    dataVisual: (
      <div className="flex gap-1 items-end h-4 opacity-75">
        {[2, 4, 3, 5].map((h, i) => (
          <div
            key={i}
            className="w-1 bg-emerald-800/55 rounded-full"
            style={{ height: `${h * 3.5}px` }}
          />
        ))}
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-emerald-800",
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
    bgGradient: "from-teal-800/[0.08] via-[#FAF8F3]/70 to-transparent",
    icon: <DatabaseZap className="w-7 h-7 text-teal-800" />,
    dataVisual: (
      <div className="flex items-center gap-2 opacity-75">
        <div className="w-2.5 h-2.5 rounded-full border border-emerald-800" />
        <span className="text-[8px] font-['JetBrains_Mono'] text-emerald-900 font-semibold">
          ANALYTICS
        </span>
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-teal-800",
    github: "https://github.com/moazzamlaptop0-beep/amazon",
  },
  {
    id: "project-nike-storefront-ui",
    title: "Nike Storefront UI",
    status: "UI/UX SHOWCASE",
    type: "Modern Frontend",
    desc: "A bold, responsive Nike-inspired web storefront crafted with custom typography, visual showcase sections, and smooth frontend interactions.",
    tech: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    bgGradient: "from-emerald-800/[0.08] via-[#FAF8F3]/70 to-transparent",
    icon: <Zap className="w-7 h-7 text-emerald-800" />,
    dataVisual: (
      <div className="flex items-center gap-1 opacity-75">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-emerald-800 rounded-full"
          />
        ))}
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-emerald-800",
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
    bgGradient: "from-teal-800/[0.08] via-[#FAF8F3]/70 to-transparent",
    icon: <Brain className="w-7 h-7 text-teal-800" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-75 w-16">
        <div className="w-3/4 h-1 bg-emerald-800/60 rounded-full self-start" />
        <div className="w-full h-1 bg-[#141413]/25 rounded-full self-end" />
        <div className="w-5/6 h-1 bg-emerald-800/40 rounded-full self-start" />
      </div>
    ),
    hoverBorder:
      "hover:border-emerald-800/45 shadow-[0_14px_34px_rgba(20,20,19,0.06)]",
    accent: "text-teal-800",
    github: "https://github.com/moazzamlaptop0-beep/psychology-chatbot",
    live: "https://psychology-chatbot1.streamlit.app/",
  },
];

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-5 py-2.5 border-b border-[#141413]/10 bg-[#ECE9E1]/85 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/80" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-[#5C5952] font-medium tracking-wider truncate max-w-[65%]">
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
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="pt-0 pb-10 px-6 max-w-6xl mx-auto relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Ambient Warm Stone & Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-emerald-700/[0.06] blur-[150px] pointer-events-none -z-10"
      />

      <div>
        {/* Header */}
        <div className="mb-4 p-5 md:p-6 border border-[#141413]/12 rounded-[2.25rem] bg-[#F4F2EC]/95 relative overflow-hidden shadow-[0_12px_34px_rgba(20,20,19,0.05)]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 relative z-10">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-emerald-800 font-['JetBrains_Mono'] text-[10px] font-semibold tracking-[0.32em] uppercase bg-emerald-800/10 border border-emerald-800/25 px-3.5 py-1 rounded-full">
                <Terminal className="w-3.5 h-3.5" />
                <span>Project Repository // 2026_V1</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#141413] tracking-tight leading-none font-['Space_Grotesk']">
                Intelligence{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-teal-700 italic font-serif pr-1">
                  Hub.
                </span>
              </h2>
            </div>

            <a
              href="https://github.com/moazzamlaptop0-beep"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-[#141413]/15 bg-[#FAF8F3] text-[#141413] font-['JetBrains_Mono'] font-semibold hover:bg-emerald-800 hover:text-white hover:border-emerald-800 transition-colors duration-300 shadow-xs"
            >
              <span className="text-xs uppercase tracking-widest">
                <span className="text-emerald-800 group-hover:text-emerald-200">
                  $
                </span>{" "}
                git clone --all
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projectHub.map((project, index) => {
            const isFocused = focusedId === project.id;
            return (
              <div
                key={project.id || index}
                id={project.id}
                className={`scroll-mt-24 relative rounded-[2rem] border bg-[#F4F2EC]/95 overflow-hidden group transition-colors duration-300 ${
                  isFocused
                    ? "border-emerald-800 ring-2 ring-emerald-800/35"
                    : `border-[#141413]/12 ${project.hoverBorder}`
                }`}
              >
                <WindowChrome tab={`~/projects/${slugify(project.title)}`} />

                <div
                  className={`relative h-36 overflow-hidden bg-[#ECE9E1]/70 bg-gradient-to-br ${project.bgGradient}`}
                >
                  <div className="absolute inset-x-6 top-5 flex justify-between items-start z-20">
                    <div className="p-3.5 bg-[#FAF8F3]/90 backdrop-blur-xl rounded-2xl border border-[#141413]/12 shadow-md">
                      {project.icon}
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className="flex items-center gap-1.5 text-[9px] font-['JetBrains_Mono'] font-semibold text-[#262522] bg-[#FAF8F3]/90 px-3.5 py-1.5 rounded-full border border-[#141413]/12 tracking-widest uppercase">
                        <GitBranch className="w-3 h-3 text-emerald-800" />
                        {slugify(project.status)}
                      </span>
                      {project.dataVisual}
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-4 relative z-30 flex flex-col justify-between">
                  <div>
                    <div className="mb-2.5">
                      <h3 className="text-2xl md:text-3xl font-black text-[#141413] mb-1 tracking-tight group-hover:text-emerald-800 transition-colors duration-300 font-['Space_Grotesk']">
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

                    <p className="text-[#4A4843] text-sm leading-relaxed mb-4">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-4 pt-3.5 border-t border-[#141413]/10">
                      {project.tech.map((t, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-[#FAF8F3] border border-[#141413]/12 rounded-full text-[10px] font-['JetBrains_Mono'] font-medium text-[#262522] group-hover:border-emerald-800/40 transition-colors"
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
                        className="flex-1 py-3 px-4 bg-[#FAF8F3] border border-[#141413]/15 rounded-xl text-[#141413] text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-[#141413] hover:text-white transition-all flex items-center justify-center gap-2"
                      >
                        <span className="text-emerald-800 group-hover:text-emerald-300">
                          $
                        </span>{" "}
                        git clone <ExternalLink size={12} />
                      </a>

                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 py-3 px-4 bg-emerald-800/12 border border-emerald-800/35 rounded-xl text-emerald-900 text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-emerald-800 hover:text-white transition-all flex items-center justify-center gap-2"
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