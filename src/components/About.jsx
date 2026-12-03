import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layout,
  Database,
  Brain,
  ArrowUpRight,
  Sparkles,
  Code2,
  Award,
  ShieldCheck,
  Play,
  Pause,
} from "lucide-react";

const skills = [
  {
    title: "Frontend Development",
    fileName: "frontend.tsx",
    category: "01 / INTERFACE",
    tag: "UI/UX & INTERACTION",
    stack: ["React", "Tailwind CSS", "Framer Motion", "JavaScript"],
    description:
      "Crafting responsive, high-contrast interfaces with React and modern motion design.",
    details:
      "Focused on crisp layout rhythm, tactile micro-interactions, and smooth performance across desktop and mobile viewports.",
    icon: Layout,
    number: "01",
  },
  {
    title: "Backend & DevOps",
    fileName: "backend.config",
    category: "02 / ARCHITECTURE",
    tag: "SYSTEMS & AUTOMATION",
    stack: ["Python", "FastAPI", "Node.js", "PostgreSQL", "MySQL"],
    description:
      "Building reliable APIs, structured databases, and automated backend workflows.",
    details:
      "From relational schemas and backend services to monitoring dashboards and clean environment configuration, engineering dependable foundations.",
    icon: Database,
    number: "02",
  },
  {
    title: "AI & Intelligence",
    fileName: "intelligence.py",
    category: "03 / INNOVATION",
    tag: "APPLIED AI & VISION",
    stack: ["Python", "Gemini API", "TensorFlow / Keras", "OpenCV"],
    description:
      "Integrating practical AI models, computer vision, and LLM workflows into real products.",
    details:
      "Developing intelligent assistants, classification pipelines, and data-driven tools that turn complex models into usable web experiences.",
    icon: Brain,
    number: "03",
  },
];

const DOSSIER_JUMPS = [
  { label: "01. Bio", targetId: "about-bio" },
  { label: "02. Core Stack", targetId: "skills" },
  { label: "03. Credentials", targetId: "certifications" },
];

const certifications = [
  {
    code: "LFEL1004",
    title: "Authentication and Authorization for Web/API",
    issuer: "Linux Foundation",
    date: "August 2026",
    focus: "Web & API Security",
    icon: ShieldCheck,
  },
  {
    code: "HP LIFE",
    title: "AI for Business Professionals",
    issuer: "HP Foundation",
    date: "August 2026",
    focus: "Applied AI & Strategy",
    icon: Award,
  },
];

const AUTO_PLAY_MS = 4500;
const TICK_MS = 50;

const handleSmoothJump = (e, targetId) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  e.preventDefault();
  window.history.replaceState(null, "", `#${target.id}`);
  target.scrollIntoView({ behavior: "smooth", block: "start" });
};

const handleContactClick = (e) => {
  const target =
    document.getElementById("contact") ||
    document.getElementById("contact-form");

  if (!target) return;

  e.preventDefault();
  window.history.replaceState(null, "", `#${target.id}`);
  target.scrollIntoView({ behavior: "smooth", block: "start" });

  const focusable = target.querySelector("input, textarea, button");
  if (focusable) {
    setTimeout(() => focusable.focus({ preventScroll: true }), 450);
  }
};

const About = () => {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef(0);

  const isAutoPlaying = !isPaused && !isHovered;
  const current = skills[active];
  const ActiveIcon = current.icon;

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      const next = progressRef.current + (TICK_MS / AUTO_PLAY_MS) * 100;
      if (next >= 100) {
        progressRef.current = 0;
        setProgress(0);
        setActive((curr) => (curr + 1) % skills.length);
      } else {
        progressRef.current = next;
        setProgress(next);
      }
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  const handleSelectSkill = (index) => {
    setActive(index);
    progressRef.current = 0;
    setProgress(0);
  };

  return (
    <section
      id="about"
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="relative bg-[#E7E4DD] text-[#141413] overflow-x-clip pt-8 md:pt-12 pb-10 md:pb-12"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* ================= WARM STONE + CHARCOAL-EMERALD AMBIENT SYSTEM ================= */}

      {/* 1. Soft Charcoal & Emerald Ambient Wash */}
      <div
        aria-hidden="true"
        className="absolute top-12 -left-16 w-[880px] h-[520px] z-0 pointer-events-none rotate-[-6deg]"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 32% 38%, rgba(20, 20, 19, 0.12), rgba(4, 120, 87, 0.11) 52%, transparent 78%)",
          filter: "blur(36px)",
        }}
      />

      {/* 2. Secondary Lower-Right Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-0 w-[560px] h-[420px] rounded-full bg-emerald-700/[0.08] blur-[150px] z-0 pointer-events-none"
      />

      {/* 3. Radial-Masked Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(20, 20, 19, 0.13) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 68% at 50% 45%, #000 22%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 76% 68% at 50% 45%, #000 22%, transparent 82%)",
        }}
      />

      {/* ================= FOREGROUND CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-20">
        {/* ================= ARCHITECTURAL DOSSIER INDEX BAR ================= */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-12"
        >
          {/* Dual-tone Emerald + Coral Top Hairline */}
          <div className="relative h-[1px] w-full bg-white/75 mb-4">
            <span className="absolute left-0 top-0 h-[2px] w-20 bg-emerald-800" />
            <span className="absolute left-20 top-0 h-[2px] w-6 bg-[#FF5A36]" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F3]/60 backdrop-blur-md border border-white/80 font-['JetBrains_Mono'] text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[#4A4843] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
              <span className="font-bold text-[#141413]">SECTION // 01</span>
              <span className="text-[#5C5952] hidden sm:inline">
                · ENGINEER PROFILE
              </span>
            </div>

            {/* Frosted Glass Quick Section Jump Pills */}
            <nav
              aria-label="About section navigation"
              className="flex flex-wrap items-center gap-1.5"
            >
              {DOSSIER_JUMPS.map((jump) => (
                <a
                  key={jump.targetId}
                  href={`#${jump.targetId}`}
                  onClick={(e) => handleSmoothJump(e, jump.targetId)}
                  className="px-3 py-1.5 rounded-full bg-[#FAF8F3]/55 hover:bg-white/90 backdrop-blur-md border border-white/80 hover:border-[#FF5A36]/55 hover:text-[#D94322] font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider text-[#262522] transition-all shadow-2xs"
                >
                  {jump.label}
                </a>
              ))}
            </nav>
          </div>
        </motion.div>

        {/* ================= TOP INTRO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-['JetBrains_Mono'] text-[11px] tracking-[0.32em] uppercase text-emerald-900 font-bold mb-5">
              Portfolio // 2026
            </p>

            <h1 className="text-[clamp(3.4rem,8.5vw,7.5rem)] leading-[0.9] font-black tracking-tight font-['Space_Grotesk'] text-[#141413]">
              hey! i&apos;m
              <br />
              <span className="inline-block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700">
                Moazzam Butt.
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:pt-6 max-w-xs"
          >
            <div className="flex items-center gap-1.5 mb-5">
              <div className="w-8 h-[2px] bg-emerald-800" />
              <div className="w-2.5 h-[2px] bg-[#FF5A36]" />
            </div>

            <p className="text-sm text-[#3F3D39] font-medium leading-[1.85]">
              A full-stack and AI-focused developer building clean interfaces,
              scalable backends, and practical digital tools with modern
              engineering workflows.
            </p>

            <p className="mt-5 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-950 font-bold">
              Builder &amp; Problem Solver
            </p>
          </motion.div>
        </div>

        {/* ================= ABOUT ME ================= */}
        <div
          id="about-bio"
          className="scroll-mt-24 mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-[0.6fr_1.6fr] gap-10 md:gap-12 items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FAF8F3]/60 backdrop-blur-md border border-white/80 w-fit shadow-2xs"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-emerald-950 font-bold">
              About Me // 001
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-['JetBrains_Mono'] text-xs text-emerald-900 font-semibold italic mb-6">
              &ldquo;Turning ambitious ideas into sharp, working software.&rdquo;
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-[1.45] font-bold tracking-tight text-[#141413] font-['Space_Grotesk']">
              I focus on crafting{" "}
              <span className="text-emerald-800">
                clean, responsive digital products
              </span>{" "}
              that combine strong UI polish with dependable engineering.
              <span className="text-[#5C5952] font-normal">
                {" "}
                Whether shaping a React frontend, wiring up backend APIs and
                databases, or integrating AI workflows, I enjoy shipping things
                that actually work in practice.
              </span>
            </h2>

            <div className="flex items-center gap-4 mt-8">
              <span className="w-10 h-[1.5px] bg-gradient-to-r from-emerald-800 to-[#FF5A36]" />
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-[#4A4843] font-semibold uppercase">
                Architect. Build. Ship.
              </span>
            </div>
          </motion.div>
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="my-12 md:my-14 h-[1px] bg-white/75" />

        {/* ================= SKILLS INTRO ================= */}
        <div
          id="skills"
          className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-900 font-bold mb-4">
              What I Bring // 002
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.98] font-['Space_Grotesk'] text-[#141413]">
              Things I{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 italic font-serif pr-1">
                work with.
              </span>
            </h2>
          </motion.div>

          <p className="max-w-md text-sm font-medium leading-[1.85] text-[#3F3D39] md:ml-auto">
            A practical mix of frontend craft, backend systems, and applied AI.
            Auto-cycles smoothly — hover or pause anytime to inspect a track.
          </p>
        </div>

        {/* ================= FROSTED GLASS SKILLS EXPLORER ================= */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="relative grid grid-cols-1 lg:grid-cols-[0.88fr_1.5fr] border border-white/70 rounded-[2.25rem] overflow-hidden bg-[#FAF8F3]/45 backdrop-blur-md shadow-[0_18px_46px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          {/* Top Charcoal, Emerald & Coral Accent Strip */}
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-[2px] pointer-events-none z-30"
            style={{
              background:
                "linear-gradient(90deg, #141413 0%, #064E3B 42%, #047857 72%, #FF5A36 100%)",
            }}
          />

          {/* Specular Glass Highlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-emerald-900/[0.04] pointer-events-none z-0"
          />

          {/* Left Navigation (Translucent Frosted Glass Rail) */}
          <div className="relative z-10 border-b lg:border-b-0 lg:border-r border-white/60 flex flex-col justify-between bg-white/25 backdrop-blur-sm">
            <div className="p-6 md:p-7">
              <div className="flex justify-between items-center mb-6">
                <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.25em] text-emerald-950 font-bold">
                  Core Tracks
                </span>
                <Code2 size={16} className="text-[#FF5A36]" />
              </div>

              <div className="space-y-2.5">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  const isActive = active === index;

                  return (
                    <button
                      key={skill.fileName}
                      type="button"
                      onClick={() => handleSelectSkill(index)}
                      className={`w-full text-left p-4 md:p-5 rounded-2xl border backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-white/80 border-emerald-800/35 shadow-[0_8px_22px_rgba(6,24,18,0.06)]"
                          : "bg-white/25 border-transparent hover:bg-white/55 hover:border-white/80"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-3">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`text-xs font-['JetBrains_Mono'] ${
                              isActive
                                ? "text-[#FF5A36] font-bold"
                                : "text-[#6E6B63]"
                            }`}
                          >
                            {skill.number}
                          </span>

                          <div>
                            <h3
                              className={`text-sm md:text-base font-bold font-['Space_Grotesk'] transition ${
                                isActive ? "text-[#141413]" : "text-[#3F3D39]"
                              }`}
                            >
                              {skill.title}
                            </h3>

                            <p className="font-['JetBrains_Mono'] text-[10px] text-[#5C5952] mt-1 tracking-widest">
                              {skill.category}
                            </p>
                          </div>
                        </div>

                        <Icon
                          size={18}
                          className={
                            isActive ? "text-emerald-800" : "text-[#6E6B63]"
                          }
                        />
                      </div>

                      {/* Auto-play Progress Track on Active Item */}
                      {isActive && (
                        <div className="h-[2.5px] w-full bg-[#141413]/10 mt-4 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-800 via-[#FF5A36] to-emerald-700 rounded-full transition-[width] duration-75 ease-linear"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-7 py-4 border-t border-white/60 bg-white/20 flex justify-between items-center font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#4A4843]">
              <span className="inline-flex items-center gap-2 font-semibold">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isAutoPlaying
                      ? "bg-emerald-700 animate-pulse"
                      : "bg-[#FF5A36]"
                  }`}
                />
                {isPaused ? "Paused" : isHovered ? "Hover Paused" : "Auto-Play"}
              </span>
              <span className="text-emerald-950 font-bold">
                0{active + 1} / 03
              </span>
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="relative p-7 md:p-11 lg:p-12 min-h-[390px] flex flex-col justify-between overflow-hidden bg-white/10">
            <div className="absolute -top-28 -right-28 w-72 h-72 rounded-full bg-emerald-700/[0.09] blur-[100px] pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative z-10"
              >
                <div className="flex justify-between items-center mb-10">
                  <span className="px-3 py-1 rounded-full bg-white/65 backdrop-blur-sm border border-white/80 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-950 font-bold shadow-2xs">
                    {current.fileName}
                  </span>

                  <span className="font-['JetBrains_Mono'] text-[10px] font-semibold text-[#5C5952]">
                    {current.tag}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div
                    style={{
                      background:
                        "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                    }}
                    className="w-12 h-12 rounded-2xl border border-emerald-500/35 flex items-center justify-center shadow-[0_8px_20px_rgba(6,78,59,0.22)]"
                  >
                    <ActiveIcon size={22} className="text-[#FAF8F3]" />
                  </div>

                  <div>
                    <p className="font-['JetBrains_Mono'] text-[10px] tracking-widest text-[#5C5952] font-semibold uppercase mb-0.5">
                      Capability Profile
                    </p>

                    <h3 className="text-2xl md:text-3xl font-black tracking-tight font-['Space_Grotesk'] text-[#141413]">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base md:text-lg text-[#1E1D1B] font-medium leading-relaxed max-w-xl">
                  {current.description}
                </p>

                <p className="text-sm text-[#3F3D39] leading-[1.85] mt-4 max-w-xl">
                  {current.details}
                </p>

                <div className="mt-8">
                  <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-[#5C5952] font-semibold mb-4">
                    Technologies &amp; Tools
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {current.stack.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full border border-white/85 bg-white/65 hover:bg-white/90 backdrop-blur-sm font-['JetBrains_Mono'] text-xs font-semibold text-[#141413] hover:border-[#FF5A36]/55 hover:text-emerald-950 transition duration-200 shadow-2xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-10 pt-5 border-t border-white/60 flex flex-wrap justify-between items-center gap-4">
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-[#5C5952] font-semibold uppercase">
                Continuously Iterating
              </span>

              <div className="flex items-center gap-4">
                {/* Frosted Play / Pause Button */}
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/85 bg-white/65 hover:bg-white/90 backdrop-blur-sm hover:border-[#FF5A36]/55 hover:text-emerald-950 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider text-[#141413] transition cursor-pointer shadow-2xs"
                >
                  {isPaused ? (
                    <Play size={11} className="text-emerald-800" />
                  ) : (
                    <Pause size={11} className="text-[#FF5A36]" />
                  )}
                  <span>{isPaused ? "Play" : "Pause"}</span>
                </button>

                {/* Indicator Dots */}
                <div className="flex gap-2">
                  {skills.map((_, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSelectSkill(index)}
                      aria-label={`Select skill ${index + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active === index
                          ? "w-8 bg-[#FF5A36]"
                          : "w-2 bg-[#141413]/20 hover:bg-emerald-800/55"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= FROSTED GLASS CERTIFICATIONS ================= */}
        <div id="certifications" className="scroll-mt-24 mt-12 md:mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-900 font-bold mb-3">
                Credentials // 2026
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight font-['Space_Grotesk'] text-[#141413]">
                Certifications
              </h3>
            </div>
            <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-[#5C5952] font-semibold">
              Verified Coursework &amp; Training
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => {
              const CertIcon = cert.icon;
              return (
                <div
                  key={cert.title}
                  className="group relative rounded-[2rem] border border-white/75 bg-[#FAF8F3]/48 hover:bg-[#FAF8F3]/72 hover:border-emerald-800/40 p-6 md:p-7 backdrop-blur-md transition-all duration-300 flex flex-col justify-between shadow-[0_12px_32px_rgba(6,24,18,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] overflow-hidden"
                >
                  {/* Specular Glass Highlight */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-emerald-900/[0.04] pointer-events-none z-0"
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 backdrop-blur-sm border border-white/85 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-emerald-950 font-bold shadow-2xs">
                        <CertIcon size={12} className="text-[#FF5A36]" />
                        <span>{cert.code}</span>
                      </span>
                      <span className="font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-widest text-[#5C5952]">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="text-lg md:text-xl font-bold font-['Space_Grotesk'] text-[#141413] group-hover:text-emerald-900 transition-colors leading-snug">
                      {cert.title}
                    </h4>

                    <p className="mt-2 text-xs sm:text-sm text-[#3F3D39] font-medium">
                      Issued by{" "}
                      <span className="text-[#141413] font-bold">
                        {cert.issuer}
                      </span>
                    </p>
                  </div>

                  <div className="relative z-10 mt-5 pt-3.5 border-t border-white/65 flex items-center justify-between font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#5C5952] font-semibold">
                    <span>Focus Area</span>
                    <span className="text-emerald-900 font-bold">
                      {cert.focus}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= BOTTOM CTA ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 md:mt-12 mb-1 flex flex-col md:flex-row justify-between gap-6 items-start md:items-end"
        >
          <div>
            <Sparkles size={20} className="text-[#FF5A36] mb-3" />

            <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl font-['Space_Grotesk'] text-[#141413]">
              Good ideas deserve{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700">
                great execution.
              </span>
            </h3>
          </div>

          <a
            href="#contact"
            onClick={handleContactClick}
            className="group inline-flex items-center gap-4 pl-5 pr-2 py-2 rounded-full bg-[#FAF8F3]/60 hover:bg-white/90 backdrop-blur-md border border-white/80 hover:border-[#FF5A36]/55 text-sm font-['JetBrains_Mono'] font-bold text-[#141413] hover:text-[#D94322] transition-all shadow-2xs"
          >
            <span>Let&apos;s build together</span>

            <span className="w-10 h-10 rounded-full border border-white/90 bg-white/75 flex items-center justify-center group-hover:bg-[#FF5A36] group-hover:border-[#FF5A36] group-hover:text-white transition-all duration-300 shadow-2xs">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;