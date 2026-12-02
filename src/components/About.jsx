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
      className="relative bg-[#E7E4DD] text-[#141413] overflow-x-clip pt-8 md:pt-12 pb-8 md:pb-10"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* ================= WARM GREY + BLACK-EMERALD BACKGROUND SYSTEM ================= */}

      {/* 1. Soft Warm Grey & Emerald Wash */}
      <div
        aria-hidden="true"
        className="absolute top-12 -left-16 w-[880px] h-[520px] z-0 pointer-events-none rotate-[-6deg]"
        style={{
          background:
            "radial-gradient(ellipse 58% 48% at 32% 38%, rgba(20, 20, 19, 0.12), rgba(4, 120, 87, 0.1) 52%, transparent 78%)",
          filter: "blur(34px)",
        }}
      />

      {/* 2. Secondary Lower-Right Warm Grey Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-0 w-[560px] h-[420px] rounded-full bg-[#D3CEC2]/65 blur-[150px] z-0 pointer-events-none"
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
      <div className="max-w-6xl mx-auto px-6 relative z-20">
        {/* ================= ARCHITECTURAL DOSSIER INDEX BAR (REPLACES MARQUEE) ================= */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-12"
        >
          {/* Dual-tone Emerald + Coral Top Hairline */}
          <div className="relative h-[1px] w-full bg-[#141413]/14 mb-4">
            <span className="absolute left-0 top-0 h-[2px] w-20 bg-emerald-800" />
            <span className="absolute left-20 top-0 h-[2px] w-6 bg-[#FF5A36]" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2.5 font-['JetBrains_Mono'] text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[#4A4843]">
              <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
              <span className="font-bold text-[#141413]">SECTION // 01</span>
              <span className="text-[#6E6B63] hidden sm:inline">
                · ENGINEER PROFILE
              </span>
            </div>

            {/* Quick Section Jump Pills */}
            <nav
              aria-label="About section navigation"
              className="flex flex-wrap items-center gap-1.5"
            >
              {DOSSIER_JUMPS.map((jump) => (
                <a
                  key={jump.targetId}
                  href={`#${jump.targetId}`}
                  onClick={(e) => handleSmoothJump(e, jump.targetId)}
                  className="px-2.5 py-1 rounded-lg bg-[#DDD8CE]/90 border border-[#141413]/12 hover:border-[#FF5A36]/60 hover:bg-[#FAF8F3] hover:text-[#D94322] font-['JetBrains_Mono'] text-[10px] font-semibold uppercase tracking-wider text-[#3A3834] transition-all"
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
            <p className="font-['JetBrains_Mono'] text-[11px] tracking-[0.32em] uppercase text-emerald-800 font-semibold mb-5">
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
              <div className="w-8 h-[2px] bg-emerald-700" />
              <div className="w-2.5 h-[2px] bg-[#FF5A36]" />
            </div>

            <p className="text-sm text-[#4A4843] leading-[1.85]">
              A full-stack and AI-focused developer building clean interfaces,
              scalable backends, and practical digital tools with modern
              engineering workflows.
            </p>

            <p className="mt-5 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-800 font-semibold">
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
            className="flex items-center gap-3 pt-1"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-700" />
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-[#5C5952] font-semibold">
              About Me // 001
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-['JetBrains_Mono'] text-xs text-emerald-800 italic mb-6">
              &ldquo;Turning ambitious ideas into sharp, working software.&rdquo;
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-[1.45] font-bold tracking-tight text-[#141413] font-['Space_Grotesk']">
              I focus on crafting{" "}
              <span className="text-emerald-800">
                clean, responsive digital products
              </span>{" "}
              that combine strong UI polish with dependable engineering.
              <span className="text-[#636058] font-normal">
                {" "}
                Whether shaping a React frontend, wiring up backend APIs and
                databases, or integrating AI workflows, I enjoy shipping things
                that actually work in practice.
              </span>
            </h2>

            <div className="flex items-center gap-4 mt-8">
              <span className="w-10 h-[1px] bg-emerald-800/70" />
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-[#5C5952] uppercase">
                Architect. Build. Ship.
              </span>
            </div>
          </motion.div>
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="my-12 md:my-14 h-[1px] bg-[#141413]/12" />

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
            <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-800 font-semibold mb-4">
              What I Bring // 002
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.98] font-['Space_Grotesk'] text-[#141413]">
              Things I{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-teal-700 italic font-serif">
                work with.
              </span>
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-[1.85] text-[#4A4843] md:ml-auto">
            A practical mix of frontend craft, backend systems, and applied AI.
            Auto-cycles smoothly — hover or pause anytime to inspect a track.
          </p>
        </div>

        {/* ================= SKILLS EXPLORER ================= */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.5fr] border border-[#141413]/14 rounded-[2rem] overflow-hidden bg-[#DDD8CE]/95 backdrop-blur-xl shadow-[0_14px_38px_rgba(20,20,19,0.06)]"
        >
          {/* Left Navigation */}
          <div className="border-b lg:border-b-0 lg:border-r border-[#141413]/12 flex flex-col justify-between bg-[#D2CDC2]/85">
            <div className="p-6 md:p-7">
              <div className="flex justify-between items-center mb-6">
                <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.25em] text-[#5C5952] font-semibold">
                  Core Tracks
                </span>
                <Code2 size={16} className="text-emerald-800" />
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
                      className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#E6E2D8] border-emerald-800/45 shadow-xs"
                          : "border-transparent hover:bg-[#E6E2D8]/65 hover:border-[#141413]/12"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-3">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`text-xs font-['JetBrains_Mono'] ${
                              isActive
                                ? "text-emerald-800 font-semibold"
                                : "text-[#7A776F]"
                            }`}
                          >
                            {skill.number}
                          </span>

                          <div>
                            <h3
                              className={`text-sm md:text-base font-bold font-['Space_Grotesk'] transition ${
                                isActive ? "text-[#141413]" : "text-[#4A4843]"
                              }`}
                            >
                              {skill.title}
                            </h3>

                            <p className="font-['JetBrains_Mono'] text-[10px] text-[#6E6B63] mt-1 tracking-widest">
                              {skill.category}
                            </p>
                          </div>
                        </div>

                        <Icon
                          size={18}
                          className={
                            isActive ? "text-emerald-800" : "text-[#7A776F]"
                          }
                        />
                      </div>

                      {/* Auto-play Progress Track on Active Item */}
                      {isActive && (
                        <div className="h-[2.5px] w-full bg-[#141413]/10 mt-4 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-800 rounded-full transition-[width] duration-75 ease-linear"
                            style={{ width: `${Math.min(progress, 100)}%` }}
                          />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-7 py-4 border-t border-[#141413]/12 flex justify-between items-center font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#6E6B63]">
              <span className="inline-flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isAutoPlaying
                      ? "bg-emerald-700 animate-pulse"
                      : "bg-[#FF5A36]"
                  }`}
                />
                {isPaused ? "Paused" : isHovered ? "Hover Paused" : "Auto-Play"}
              </span>
              <span className="text-emerald-800 font-semibold">
                0{active + 1} / 03
              </span>
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="relative p-7 md:p-11 lg:p-12 min-h-[390px] flex flex-col justify-between overflow-hidden bg-[#DDD8CE]">
            <div className="absolute -top-28 -right-28 w-72 h-72 rounded-full bg-emerald-700/[0.06] blur-[100px] pointer-events-none" />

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
                  <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-800 font-semibold">
                    {current.fileName}
                  </span>

                  <span className="font-['JetBrains_Mono'] text-[10px] text-[#6E6B63]">
                    {current.tag}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl border border-emerald-800/30 bg-emerald-800/12 flex items-center justify-center">
                    <ActiveIcon size={22} className="text-emerald-800" />
                  </div>

                  <div>
                    <p className="font-['JetBrains_Mono'] text-[10px] tracking-widest text-[#6E6B63] uppercase mb-0.5">
                      Capability Profile
                    </p>

                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight font-['Space_Grotesk'] text-[#141413]">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base md:text-lg text-[#262522] leading-relaxed max-w-xl">
                  {current.description}
                </p>

                <p className="text-sm text-[#4A4843] leading-[1.85] mt-4 max-w-xl">
                  {current.details}
                </p>

                <div className="mt-8">
                  <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-[#6E6B63] mb-4">
                    Technologies &amp; Tools
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {current.stack.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full border border-[#141413]/14 bg-[#D2CDC2] font-['JetBrains_Mono'] text-xs text-[#262522] hover:border-emerald-800/50 hover:text-emerald-800 transition duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-10 pt-5 border-t border-[#141413]/12 flex justify-between items-center gap-4">
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-[#6E6B63] uppercase">
                Continuously Iterating
              </span>

              <div className="flex items-center gap-4">
                {/* Play / Pause Button */}
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={isPaused ? "Resume auto-play" : "Pause auto-play"}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#141413]/16 bg-[#D2CDC2] hover:border-emerald-800/50 hover:text-emerald-800 font-['JetBrains_Mono'] text-[10px] uppercase tracking-wider text-[#262522] transition cursor-pointer"
                >
                  {isPaused ? <Play size={11} /> : <Pause size={11} />}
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
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        active === index
                          ? "w-8 bg-emerald-800"
                          : "w-2 bg-[#B5AFA2] hover:bg-[#938D80]"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CERTIFICATIONS ================= */}
        <div id="certifications" className="scroll-mt-24 mt-12 md:mt-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-800 font-semibold mb-3">
                Credentials // 2026
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight font-['Space_Grotesk'] text-[#141413]">
                Certifications
              </h3>
            </div>
            <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-[#6E6B63]">
              Verified Coursework &amp; Training
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => {
              const CertIcon = cert.icon;
              return (
                <div
                  key={cert.title}
                  className="group rounded-2xl border border-[#141413]/14 bg-[#DDD8CE]/95 hover:border-emerald-800/45 p-5 md:p-6 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between shadow-[0_8px_24px_rgba(20,20,19,0.04)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/12 border border-emerald-800/30 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-emerald-900 font-semibold">
                        <CertIcon size={12} className="text-emerald-800" />
                        <span>{cert.code}</span>
                      </span>
                      <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#6E6B63]">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="text-lg md:text-xl font-bold font-['Space_Grotesk'] text-[#141413] group-hover:text-emerald-800 transition-colors leading-snug">
                      {cert.title}
                    </h4>

                    <p className="mt-2 text-xs sm:text-sm text-[#4A4843]">
                      Issued by{" "}
                      <span className="text-[#141413] font-medium">
                        {cert.issuer}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-[#141413]/12 flex items-center justify-between font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-[#6E6B63]">
                    <span>Focus Area</span>
                    <span className="text-emerald-800 font-semibold">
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
          className="mt-9 md:mt-10 mb-1 flex flex-col md:flex-row justify-between gap-6 items-start md:items-end"
        >
          <div>
            <Sparkles size={20} className="text-[#FF5A36] mb-3" />

            <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl font-['Space_Grotesk'] text-[#141413]">
              Good ideas deserve{" "}
              <span className="text-[#6E6B63] font-bold">great execution.</span>
            </h3>
          </div>

          <a
            href="#contact"
            onClick={handleContactClick}
            className="group inline-flex items-center gap-4 text-sm font-['JetBrains_Mono'] font-semibold text-[#262522] hover:text-[#D94322] transition"
          >
            <span>Let&apos;s build together</span>

            <span className="w-11 h-11 rounded-full border border-[#141413]/22 bg-[#DDD8CE] flex items-center justify-center group-hover:bg-[#FF5A36] group-hover:border-[#FF5A36] group-hover:text-white transition-all duration-300 shadow-2xs">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;