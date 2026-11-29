import React, { useState } from "react";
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

  const current = skills[active];
  const ActiveIcon = current.icon;

  return (
    <section
      id="about"
      className="relative bg-[#030303] text-white overflow-hidden py-24 md:py-32"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* ================= NEW BACKGROUND SYSTEM ================= */}

      {/* 1. Diagonal Emerald & Teal Aurora Ribbon */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-32 w-[960px] h-[520px] z-0 pointer-events-none rotate-[-8deg]"
        style={{
          background:
            "radial-gradient(ellipse 60% 48% at 35% 35%, rgba(16, 185, 129, 0.14), rgba(20, 184, 166, 0.06) 55%, transparent 78%)",
          filter: "blur(36px)",
        }}
      />

      {/* 2. Secondary Lower-Right Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-24 right-[-120px] w-[620px] h-[440px] rounded-full bg-emerald-500/[0.07] blur-[150px] z-0 pointer-events-none"
      />

      {/* 3. Radial-Masked Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
          WebkitMaskImage:
            "radial-gradient(ellipse 76% 68% at 50% 45%, #000 22%, transparent 82%)",
          maskImage:
            "radial-gradient(ellipse 76% 68% at 50% 45%, #000 22%, transparent 82%)",
        }}
      />

      {/* 4. Top & Bottom Seamless Edge Vignettes */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-24 bg-gradient-to-b from-[#030303] to-transparent z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#030303] to-transparent z-10 pointer-events-none"
      />

      {/* ================= FOREGROUND CONTENT ================= */}
      <div className="max-w-6xl mx-auto px-6 relative z-20">
        {/* ================= TOP INTRO ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-['JetBrains_Mono'] text-[11px] tracking-[0.32em] uppercase text-emerald-400/80 mb-5">
              Portfolio // 2026
            </p>

            <h1 className="text-[clamp(3.4rem,8.5vw,7.5rem)] leading-[0.9] font-black tracking-tight font-['Space_Grotesk']">
              hey! i&apos;m
              <br />
              <span className="inline-block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-emerald-200 to-emerald-400">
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
            <div className="w-10 h-[2px] bg-emerald-400 mb-5" />

            <p className="text-sm text-zinc-400 leading-[1.85]">
              A full-stack and AI-focused developer building clean interfaces,
              scalable backends, and practical digital tools with modern
              engineering workflows.
            </p>

            <p className="mt-5 font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-400">
              Builder &amp; Problem Solver
            </p>
          </motion.div>
        </div>

        {/* ================= ABOUT ME ================= */}
        <div className="mt-24 md:mt-32 grid grid-cols-1 md:grid-cols-[0.6fr_1.5fr_160px] gap-10 md:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 pt-1"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-zinc-400">
              About Me // 001
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-['JetBrains_Mono'] text-xs text-emerald-400/90 italic mb-6">
              &ldquo;Turning ambitious ideas into sharp, working software.&rdquo;
            </p>

            <h2 className="text-2xl sm:text-3xl lg:text-[34px] leading-[1.45] font-bold tracking-tight text-white font-['Space_Grotesk']">
              I focus on crafting{" "}
              <span className="text-emerald-400">
                clean, responsive digital products
              </span>{" "}
              that combine strong UI polish with dependable engineering.
              <span className="text-zinc-500 font-normal">
                {" "}
                Whether shaping a React frontend, wiring up backend APIs and
                databases, or integrating AI workflows, I enjoy shipping things
                that actually work in practice.
              </span>
            </h2>

            <div className="flex items-center gap-4 mt-8">
              <span className="w-10 h-[1px] bg-emerald-400/70" />
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-zinc-400 uppercase">
                Architect. Build. Ship.
              </span>
            </div>
          </motion.div>

          {/* Profile Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -6 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.15 }}
            className="flex justify-center md:justify-end"
          >
            <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full p-[2px] bg-gradient-to-br from-emerald-400 via-teal-400 to-emerald-900">
              <div className="w-full h-full rounded-full bg-zinc-950 overflow-hidden relative flex items-center justify-center">
                <span className="text-4xl font-bold text-white/80 font-['Space_Grotesk']">
                  M
                </span>

                <img
                  src="/profile.png"
                  alt="Moazzam Butt profile"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-1.5 -right-1.5 w-9 h-9 rounded-full bg-zinc-950 border border-emerald-500/30 flex items-center justify-center shadow-lg">
                <ArrowUpRight size={16} className="text-emerald-400" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* ================= DIVIDER ================= */}
        <div className="my-20 md:my-28 h-[1px] bg-white/[0.08]" />

        {/* ================= SKILLS INTRO ================= */}
        <div
          id="skills"
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end mb-12"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-400 mb-4">
              What I Bring // 002
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[0.98] font-['Space_Grotesk']">
              Things I{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 italic font-serif">
                work with.
              </span>
            </h2>
          </motion.div>

          <p className="max-w-md text-sm leading-[1.85] text-zinc-400 md:ml-auto">
            A practical mix of frontend craft, backend systems, and applied AI.
            Select a track to inspect how I approach each layer.
          </p>
        </div>

        {/* ================= SKILLS EXPLORER ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.5fr] border border-white/[0.09] rounded-[2rem] overflow-hidden bg-zinc-950/85 backdrop-blur-xl shadow-2xl">
          {/* Left Navigation */}
          <div className="border-b lg:border-b-0 lg:border-r border-white/[0.08] flex flex-col justify-between">
            <div className="p-6 md:p-7">
              <div className="flex justify-between items-center mb-6">
                <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.25em] text-zinc-400">
                  Core Tracks
                </span>
                <Code2 size={16} className="text-emerald-400" />
              </div>

              <div className="space-y-2.5">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  const isActive = active === index;

                  return (
                    <button
                      key={skill.fileName}
                      type="button"
                      onClick={() => setActive(index)}
                      className={`w-full text-left p-4 md:p-5 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? "bg-emerald-500/[0.08] border-emerald-400/40"
                          : "border-transparent hover:bg-white/[0.03] hover:border-white/[0.06]"
                      }`}
                    >
                      <div className="flex justify-between items-center gap-3">
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`text-xs font-['JetBrains_Mono'] ${
                              isActive ? "text-emerald-400" : "text-zinc-500"
                            }`}
                          >
                            {skill.number}
                          </span>

                          <div>
                            <h3
                              className={`text-sm md:text-base font-bold font-['Space_Grotesk'] transition ${
                                isActive ? "text-white" : "text-zinc-400"
                              }`}
                            >
                              {skill.title}
                            </h3>

                            <p className="font-['JetBrains_Mono'] text-[10px] text-zinc-500 mt-1 tracking-widest">
                              {skill.category}
                            </p>
                          </div>
                        </div>

                        <Icon
                          size={18}
                          className={
                            isActive ? "text-emerald-400" : "text-zinc-500"
                          }
                        />
                      </div>

                      {isActive && (
                        <motion.div
                          layoutId="activeSkillLine"
                          className="h-[2px] bg-emerald-400 mt-4 rounded-full"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="px-7 py-4 border-t border-white/[0.07] flex justify-between font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-zinc-500">
              <span>Selected Track</span>
              <span className="text-emerald-400">0{active + 1} / 03</span>
            </div>
          </div>

          {/* Right Content Panel */}
          <div className="relative p-7 md:p-11 lg:p-12 min-h-[390px] flex flex-col justify-between overflow-hidden bg-zinc-950/60">
            <div className="absolute -top-28 -right-28 w-72 h-72 rounded-full bg-emerald-500/[0.08] blur-[100px] pointer-events-none" />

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
                  <span className="font-['JetBrains_Mono'] text-[11px] uppercase tracking-[0.2em] text-emerald-400">
                    {current.fileName}
                  </span>

                  <span className="font-['JetBrains_Mono'] text-[10px] text-zinc-500">
                    {current.tag}
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl border border-emerald-400/25 bg-emerald-500/10 flex items-center justify-center">
                    <ActiveIcon size={22} className="text-emerald-400" />
                  </div>

                  <div>
                    <p className="font-['JetBrains_Mono'] text-[10px] tracking-widest text-zinc-500 uppercase mb-0.5">
                      Capability Profile
                    </p>

                    <h3 className="text-2xl md:text-3xl font-bold tracking-tight font-['Space_Grotesk'] text-white">
                      {current.title}
                    </h3>
                  </div>
                </div>

                <p className="text-base md:text-lg text-zinc-200 leading-relaxed max-w-xl">
                  {current.description}
                </p>

                <p className="text-sm text-zinc-400 leading-[1.85] mt-4 max-w-xl">
                  {current.details}
                </p>

                <div className="mt-8">
                  <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.25em] uppercase text-zinc-500 mb-4">
                    Technologies &amp; Tools
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {current.stack.map((item) => (
                      <span
                        key={item}
                        className="px-3.5 py-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] font-['JetBrains_Mono'] text-xs text-zinc-300 hover:border-emerald-400/50 hover:text-emerald-300 transition duration-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-10 pt-5 border-t border-white/[0.07] flex justify-between items-center">
              <span className="font-['JetBrains_Mono'] text-[10px] tracking-[0.2em] text-zinc-500 uppercase">
                Continuously Iterating
              </span>

              <div className="flex gap-2">
                {skills.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Select skill ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active === index
                        ? "w-8 bg-emerald-400"
                        : "w-2 bg-zinc-700 hover:bg-zinc-500"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ================= CERTIFICATIONS ================= */}
        <div id="certifications" className="mt-20 md:mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-['JetBrains_Mono'] text-[10px] tracking-[0.3em] uppercase text-emerald-400 mb-3">
                Credentials // 2026
              </p>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight font-['Space_Grotesk'] text-white">
                Certifications
              </h3>
            </div>
            <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-zinc-500">
              Verified Coursework &amp; Training
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certifications.map((cert) => {
              const CertIcon = cert.icon;
              return (
                <div
                  key={cert.title}
                  className="group rounded-2xl border border-white/[0.09] bg-zinc-950/85 hover:border-emerald-400/40 p-5 md:p-6 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-400/25 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.2em] text-emerald-300">
                        <CertIcon size={12} className="text-emerald-400" />
                        <span>{cert.code}</span>
                      </span>
                      <span className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-zinc-500">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="text-lg md:text-xl font-bold font-['Space_Grotesk'] text-white group-hover:text-emerald-300 transition-colors leading-snug">
                      {cert.title}
                    </h4>

                    <p className="mt-2 text-xs sm:text-sm text-zinc-400">
                      Issued by{" "}
                      <span className="text-zinc-200 font-medium">
                        {cert.issuer}
                      </span>
                    </p>
                  </div>

                  <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex items-center justify-between font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest text-zinc-500">
                    <span>Focus Area</span>
                    <span className="text-emerald-400">{cert.focus}</span>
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
          className="mt-20 md:mt-28 flex flex-col md:flex-row justify-between gap-8 items-start md:items-end"
        >
          <div>
            <Sparkles size={20} className="text-emerald-400 mb-4" />

            <h3 className="text-3xl md:text-5xl font-black tracking-tight leading-tight max-w-2xl font-['Space_Grotesk']">
              Good ideas deserve{" "}
              <span className="text-zinc-500 font-bold">great execution.</span>
            </h3>
          </div>

          <a
            href="#contact"
            onClick={handleContactClick}
            className="group inline-flex items-center gap-4 text-sm font-['JetBrains_Mono'] text-zinc-300 hover:text-white transition"
          >
            <span>Let&apos;s build together</span>

            <span className="w-11 h-11 rounded-full border border-white/15 bg-zinc-950 flex items-center justify-center group-hover:bg-emerald-500 group-hover:border-emerald-400 group-hover:text-black transition-all duration-300">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default About;