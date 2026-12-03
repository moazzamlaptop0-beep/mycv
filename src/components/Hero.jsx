import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
} from "framer-motion";

import {
  Code2,
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  GitBranch,
  Briefcase,
  Mail,
  Terminal,
  Sparkles,
  FileCode2,
  Palette,
  Braces,
  FileType2,
  Atom,
  Wind,
  Component,
  LayoutGrid,
  Compass,
  Database,
  Box,
  Shapes,
  Workflow,
  MapPin,
  Zap,
  Bot,
  Server,
  FolderGit2,
} from "lucide-react";

import Scene3D from "./Scene3D";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}=+*^?#01";

const DEV_STATS = [
  { label: "Role", value: "Systems Limited Intern" },
  { label: "Focus", value: "Frontend & AI Engineer" },
  { label: "Base", value: "Lahore, PK" },
];

const LATEST_SKILLS = [
  { name: "HTML", icon: FileCode2, color: "text-orange-700", group: "ui" },
  { name: "CSS", icon: Palette, color: "text-sky-700", group: "ui" },
  { name: "JavaScript", icon: Braces, color: "text-amber-700", group: "ui" },
  { name: "TypeScript", icon: FileType2, color: "text-blue-700", group: "ui", featured: true },
  { name: "React", icon: Atom, color: "text-cyan-700", group: "ui", featured: true },
  { name: "Tailwind", icon: Wind, color: "text-teal-700", group: "ui", featured: true },
  { name: "DaisyUI", icon: Component, color: "text-emerald-700", group: "ui" },
  { name: "MUI", icon: LayoutGrid, color: "text-indigo-700", group: "ui" },
  { name: "React Router", icon: Compass, color: "text-rose-700", group: "ui" },
  { name: "TanStack", icon: Database, color: "text-amber-800", group: "ui" },
  { name: "Framer Motion", icon: Sparkles, color: "text-purple-700", group: "3d", featured: true },
  { name: "Three.js / R3F", icon: Box, color: "text-zinc-800", group: "3d", featured: true },
  { name: "Spline", icon: Shapes, color: "text-pink-700", group: "3d" },
  { name: "React Flow", icon: Workflow, color: "text-emerald-800", group: "3d" },
  { name: "Leaflet", icon: MapPin, color: "text-green-700", group: "3d" },
  { name: "Python", icon: Terminal, color: "text-yellow-800", group: "ai", featured: true },
  { name: "FastAPI", icon: Zap, color: "text-teal-800", group: "ai", featured: true },
  { name: "Gemini API", icon: Bot, color: "text-violet-700", group: "ai", featured: true },
  { name: ".NET / SignalR", icon: Server, color: "text-indigo-800", group: "ai" },
];

const SKILL_FILTERS = [
  { id: "all", label: "All", meta: "Core Stack Highlights" },
  { id: "ui", label: "UI", meta: "Frontend & Design Systems" },
  { id: "3d", label: "3D", meta: "Motion, WebGL & Maps" },
  { id: "ai", label: "AI/BE", meta: "Python, LLMs & Realtime" },
];

const STACK_AUTOPLAY_MS = 3200;

const CONNECT_LINKS = [
  {
    label: "GitHub",
    handle: "@moazzamlaptop0-beep",
    href: "https://github.com/moazzamlaptop0-beep",
    icon: GitBranch,
    external: true,
  },
  {
    label: "LinkedIn",
    handle: "Moazzam Ilyas Butt",
    href: "https://www.linkedin.com/in/moazzam-ilyas-butt-27134840a",
    icon: Briefcase,
    external: true,
  },
  {
    label: "Email",
    handle: "moazzam.developer@gmail.com",
    href: "mailto:moazzam.developer@gmail.com",
    icon: Mail,
    external: false,
  },
];

const CONTOUR_PATHS = [
  "M -120 190 C 220 90, 460 320, 820 180 C 1120 60, 1340 240, 1620 140",
  "M -120 275 C 260 175, 520 390, 880 250 C 1180 135, 1380 310, 1620 215",
  "M -120 365 C 210 285, 490 450, 860 330 C 1160 230, 1390 385, 1620 295",
  "M -120 460 C 280 375, 560 530, 920 420 C 1210 330, 1410 460, 1620 385",
  "M -120 555 C 240 480, 520 615, 890 510 C 1180 425, 1400 545, 1620 475",
];

const InteractiveTitle = ({ text, reduceMotion }) => {
  const [display, setDisplay] = useState(text);
  const intervalRef = useRef(null);

  const triggerScramble = () => {
    if (reduceMotion) return;
    clearInterval(intervalRef.current);

    let iteration = 0;
    intervalRef.current = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < iteration) return text[i];
            return SCRAMBLE_CHARS[
              Math.floor(Math.random() * SCRAMBLE_CHARS.length)
            ];
          })
          .join("")
      );

      iteration += 0.55;
      if (iteration >= text.length) {
        setDisplay(text);
        clearInterval(intervalRef.current);
      }
    }, 28);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <span
      onMouseEnter={triggerScramble}
      className="inline-block overflow-hidden cursor-default select-none align-bottom"
    >
      <motion.span
        initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{ duration: 0.72, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {display}
      </motion.span>
    </span>
  );
};

const Typewriter = ({ text, delay = 48 }) => {
  const reduceMotion = useReducedMotion();
  const [currentText, setCurrentText] = useState(reduceMotion ? text : "");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      setCurrentText(text);
      return;
    }
    if (currentIndex >= text.length) return;

    const timeout = setTimeout(() => {
      setCurrentText((prev) => prev + text[currentIndex]);
      setCurrentIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timeout);
  }, [currentIndex, delay, text, reduceMotion]);

  return (
    <span className="inline-flex items-center">
      {currentText}
      <motion.span
        aria-hidden="true"
        className="ml-[3px] inline-block w-[6px] h-[12px] bg-[#FF5A36]"
        animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          times: [0, 0.5, 0.5, 1],
          ease: "linear",
        }}
      />
    </span>
  );
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const [activeSkillTab, setActiveSkillTab] = useState("all");
  const [isStackHovered, setIsStackHovered] = useState(false);

  const activeFilterObj =
    SKILL_FILTERS.find((t) => t.id === activeSkillTab) || SKILL_FILTERS[0];

  useEffect(() => {
    if (reduceMotion || isStackHovered) return;

    const timer = setTimeout(() => {
      setActiveSkillTab((prev) => {
        const currentIndex = SKILL_FILTERS.findIndex((t) => t.id === prev);
        const nextIndex = (currentIndex + 1) % SKILL_FILTERS.length;
        return SKILL_FILTERS[nextIndex].id;
      });
    }, STACK_AUTOPLAY_MS);

    return () => clearTimeout(timer);
  }, [reduceMotion, isStackHovered, activeSkillTab]);

  const filteredSkills =
    activeSkillTab === "all"
      ? LATEST_SKILLS.filter((s) => s.featured)
      : LATEST_SKILLS.filter((s) => s.group === activeSkillTab);

  const mouseX = useMotionValue(600);
  const mouseY = useMotionValue(350);

  const springX = useSpring(mouseX, { stiffness: 55, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 55, damping: 26 });

  const parallaxX = useTransform(springX, [0, 1200], [18, -18]);
  const parallaxY = useTransform(springY, [0, 800], [14, -14]);
  const asteriskRotate = useTransform(springX, [0, 1400], [-35, 55]);

  const spotlightBg = useTransform(
    [springX, springY],
    ([x, y]) =>
      `radial-gradient(560px circle at ${x}px ${y}px, rgba(4,120,87,0.16), rgba(20,20,19,0.03) 48%, transparent 74%)`
  );

  const cardNormX = useMotionValue(0);
  const cardNormY = useMotionValue(0);
  const cardTiltX = useSpring(
    useTransform(cardNormY, [-0.5, 0.5], [2.4, -2.4]),
    { stiffness: 140, damping: 24 }
  );
  const cardTiltY = useSpring(
    useTransform(cardNormX, [-0.5, 0.5], [-2.4, 2.4]),
    { stiffness: 140, damping: 24 }
  );
  const portraitShiftX = useSpring(
    useTransform(cardNormX, [-0.5, 0.5], [-8, 8]),
    { stiffness: 120, damping: 24 }
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const heroScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const heroScrollOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.72]);

  const handleMouseMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleCardMove = (e) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    cardNormX.set((e.clientX - rect.left) / rect.width - 0.5);
    cardNormY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    cardNormX.set(0);
    cardNormY.set(0);
  };

  const handleScrollTo = (e, targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  const leftCardVariants = {
    hidden: { opacity: 0, x: -18, y: 8 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.55,
        delay: 0.08 + i * 0.1,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const stackContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.025,
        delayChildren: reduceMotion ? 0 : 0.03,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.14, ease: "easeIn" },
    },
  };

  const stackBadgeVariants = {
    hidden: reduceMotion
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.84, y: 8 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 380,
        damping: 24,
      },
    },
    exit: reduceMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          scale: 0.88,
          y: -4,
          transition: { duration: 0.12 },
        },
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full max-w-full min-h-screen flex flex-col justify-between relative px-4 sm:px-8 lg:px-10 pt-16 md:pt-20 pb-0 overflow-x-clip bg-[#E7E4DD] text-[#141413]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;900&display=swap');

        @keyframes heroBeamSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }

        .hero-border-beam {
          animation: heroBeamSweep 5.5s ease-in-out infinite;
        }

        .stack-scroll {
          scrollbar-width: none;
        }

        .stack-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>

      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-75 pointer-events-none">
        <Scene3D />
      </div>

      {/* Ambient Ribbons */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-20 -left-16 w-[740px] h-[380px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 35% 35%, rgba(4, 120, 87, 0.2), rgba(6, 78, 59, 0.12) 52%, transparent 76%)",
          filter: "blur(46px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { x: [-15, 25, -15], y: [0, 14, 0], rotate: [-6, 4, -6] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 -right-12 w-[700px] h-[360px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 58% 50% at 60% 55%, rgba(4, 120, 87, 0.18), rgba(20, 20, 19, 0.1) 54%, transparent 76%)",
          filter: "blur(52px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { x: [20, -20, 20], y: [10, -14, 10], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Topographic Contours */}
      <motion.div
        aria-hidden="true"
        style={
          reduceMotion
            ? undefined
            : { x: parallaxX, y: parallaxY, willChange: "transform" }
        }
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          shapeRendering="geometricPrecision"
          className="w-full h-full opacity-80"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="contourGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(20,20,19,0.12)" />
              <stop offset="48%" stopColor="rgba(4,120,87,0.34)" />
              <stop offset="100%" stopColor="rgba(20,20,19,0.12)" />
            </linearGradient>
          </defs>

          {CONTOUR_PATHS.map((d, index) => (
            <motion.path
              key={index}
              d={d}
              stroke="url(#contourGrad)"
              strokeWidth={index % 2 === 0 ? "1.4" : "1.05"}
              initial={reduceMotion ? false : { pathLength: 0.85, opacity: 0.65 }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, index % 2 === 0 ? -12 : 12, 0],
                      opacity: [0.55, 0.88, 0.55],
                    }
              }
              transition={{
                duration: 8 + index * 1.6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.45,
              }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Spotlight Sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none hidden md:block"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Main Hero Container */}
      <motion.div
        style={
          reduceMotion
            ? undefined
            : { scale: heroScrollScale, opacity: heroScrollOpacity }
        }
        className="relative z-20 flex-1 w-full max-w-[1440px] 2xl:max-w-[1560px] mx-auto flex flex-col justify-center py-2 lg:py-3"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 xl:gap-6 items-stretch">
          {/* LEFT RAIL */}
          <aside className="lg:col-span-4 xl:col-span-3 flex flex-col justify-between gap-3 min-w-0">
            {/* DEV STATS */}
            <motion.div
              custom={0}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              className="relative overflow-hidden rounded-2xl bg-[#FAF8F3]/38 backdrop-blur-md border border-white/65 p-3.5 xl:p-4 shadow-[0_8px_32px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] hover:bg-[#FAF8F3]/50 hover:border-emerald-800/40 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700" />
                <span className="inline-flex items-center gap-1.5 text-[9px] font-['JetBrains_Mono'] font-semibold text-emerald-900 bg-white/55 backdrop-blur-sm border border-white/70 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  ONLINE
                </span>
              </div>

              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-900 mb-2">
                DEV STATS
              </p>

              <div className="space-y-1 font-['JetBrains_Mono'] text-[11px] text-[#141413]">
                {DEV_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#4A4843] font-medium">
                      {stat.label}:
                    </span>
                    <span className="text-emerald-950 font-semibold text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SKILLS — COMPACT AUTO-PLAYING ARCHITECTURE MATRIX */}
            <motion.div
              custom={1}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              onMouseEnter={() => setIsStackHovered(true)}
              onMouseLeave={() => setIsStackHovered(false)}
              onFocus={() => setIsStackHovered(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setIsStackHovered(false);
                }
              }}
              className="relative overflow-hidden rounded-2xl bg-[#FAF8F3]/38 backdrop-blur-md border border-white/65 p-3.5 xl:p-4 shadow-[0_8px_32px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] hover:bg-[#FAF8F3]/50 hover:border-emerald-800/40 transition-all flex flex-col"
            >
              {/* Top Auto-Play Progress Bar */}
              {!reduceMotion && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-white/30 overflow-hidden"
                >
                  <motion.div
                    key={`${activeSkillTab}-${isStackHovered ? "paused" : "play"}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isStackHovered ? 0 : 1 }}
                    transition={{
                      duration: isStackHovered ? 0.2 : STACK_AUTOPLAY_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "0% 50%" }}
                    className="h-full w-full bg-gradient-to-r from-emerald-700 via-[#FF5A36] to-emerald-700"
                  />
                </div>
              )}

              {/* Header Row */}
              <div className="flex items-center justify-between gap-2 mb-2">
                <div>
                  <div className="h-[2px] w-9 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-1.5" />
                  <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-900 whitespace-nowrap">
                    STACK // {String(filteredSkills.length).padStart(2, "0")}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-white/55 backdrop-blur-sm border border-white/70 font-['JetBrains_Mono'] text-[8.5px] font-semibold uppercase tracking-wider text-[#4A4843]">
                  <span className="relative flex h-1.5 w-1.5">
                    {!isStackHovered && !reduceMotion && (
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-1.5 w-1.5 ${
                        isStackHovered ? "bg-amber-500" : "bg-[#FF5A36]"
                      }`}
                    />
                  </span>
                  <span>{isStackHovered ? "Paused" : "Auto"}</span>
                </span>
              </div>

              {/* Compact 4-Col Segmented Switcher */}
              <div
                role="tablist"
                aria-label="Filter tech stack"
                className="grid grid-cols-4 gap-0.5 p-0.5 mb-2 rounded-lg bg-white/45 backdrop-blur-sm border border-white/65"
              >
                {SKILL_FILTERS.map((tab) => {
                  const isTabActive = activeSkillTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isTabActive}
                      onClick={() => setActiveSkillTab(tab.id)}
                      className={`relative py-0.5 rounded-md font-['JetBrains_Mono'] text-[8.5px] font-semibold uppercase tracking-wider text-center whitespace-nowrap transition-colors cursor-pointer ${
                        isTabActive
                          ? "text-[#FAF8F3]"
                          : "text-[#4A4843] hover:text-[#141413]"
                      }`}
                    >
                      {isTabActive && (
                        <motion.span
                          layoutId="activeSkillTabPill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-md bg-[#141413] shadow-2xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Compact Fixed-Height Pills Viewport */}
              <div className="h-[96px] xl:h-[100px] overflow-y-auto stack-scroll">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSkillTab}
                    variants={stackContainerVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="flex flex-wrap content-start gap-1 w-full"
                  >
                    {filteredSkills.map((skill) => {
                      const SkillIcon = skill.icon;
                      return (
                        <motion.span
                          key={skill.name}
                          variants={stackBadgeVariants}
                          whileHover={
                            reduceMotion
                              ? undefined
                              : { y: -1.5, scale: 1.03 }
                          }
                          className="group inline-flex items-center gap-1 px-1.5 py-[2px] rounded-md bg-white/65 backdrop-blur-sm border border-white/80 shadow-[0_1px_3px_rgba(20,20,19,0.04)] font-['JetBrains_Mono'] text-[9.5px] font-semibold text-[#141413] hover:border-[#FF5A36]/65 hover:bg-white/95 transition-colors cursor-default"
                        >
                          <span className="w-3 h-3 rounded bg-white/80 group-hover:bg-[#FF5A36]/15 border border-[#141413]/10 flex items-center justify-center shrink-0 transition-colors">
                            <SkillIcon
                              className={`w-2 h-2 ${skill.color} group-hover:scale-110 transition-transform`}
                              strokeWidth={2.2}
                            />
                          </span>
                          <span className="whitespace-nowrap">{skill.name}</span>
                        </motion.span>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Category Footer */}
              <div className="mt-1.5 pt-1.5 border-t border-white/55 flex items-center justify-between gap-2 font-['JetBrains_Mono'] text-[8.5px] text-[#4A4843]">
                <span className="truncate font-medium">
                  {activeFilterObj.meta}
                </span>
                <span className="shrink-0 font-semibold text-emerald-900">
                  {filteredSkills.length}/{LATEST_SKILLS.length}
                </span>
              </div>
            </motion.div>

            {/* CONNECT */}
            <motion.div
              custom={2}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              className="rounded-2xl bg-[#FAF8F3]/38 backdrop-blur-md border border-white/65 p-3.5 xl:p-4 shadow-[0_8px_32px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.75)] hover:bg-[#FAF8F3]/50 hover:border-emerald-800/40 transition-all"
            >
              <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-2" />
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-900 mb-2">
                CONNECT
              </p>

              <div className="space-y-1.5">
                {CONNECT_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      title={item.handle}
                      className="group flex items-center justify-between gap-2.5 px-2.5 py-1.5 rounded-xl bg-white/45 backdrop-blur-sm border border-white/70 hover:border-emerald-700/60 hover:bg-white/80 hover:translate-x-1 transition-all duration-200"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-emerald-800 shrink-0 group-hover:scale-110 transition-transform" />
                        <div className="min-w-0">
                          <p className="font-['JetBrains_Mono'] text-[10.5px] font-semibold text-[#141413] group-hover:text-emerald-800 transition-colors leading-tight">
                            {item.label}
                          </p>
                          <p className="font-['JetBrains_Mono'] text-[9px] text-[#4A4843] truncate leading-tight">
                            {item.handle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-3.5 h-3.5 text-[#4A4843] group-hover:text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </aside>

          {/* RIGHT MAIN HERO CARD */}
          <div
            className="lg:col-span-8 xl:col-span-9 flex min-w-0"
            style={{ perspective: 1200 }}
          >
            <motion.div
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={
                reduceMotion
                  ? undefined
                  : {
                      rotateX: cardTiltX,
                      rotateY: cardTiltY,
                      transformStyle: "preserve-3d",
                    }
              }
              className="relative w-full min-w-0 flex flex-col justify-between rounded-3xl bg-[#FAF8F3]/34 backdrop-blur-md border border-white/65 shadow-[0_20px_50px_rgba(6,24,18,0.1),inset_0_1px_0_rgba(255,255,255,0.8)] overflow-hidden"
            >
              {/* Specular Glass Highlight */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-white/40 via-white/5 to-emerald-900/[0.04] pointer-events-none z-0"
              />

              {/* Animated Top Border Beam */}
              {!reduceMotion && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] overflow-hidden z-30 pointer-events-none"
                >
                  <div className="hero-border-beam w-1/3 h-full bg-gradient-to-r from-transparent via-[#FF5A36] to-transparent opacity-85" />
                </div>
              )}

              {/* Terminal Window Chrome */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-2.5 border-b border-white/50 bg-white/25 backdrop-blur-sm relative z-20">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/85" />
                  <span className="ml-2 font-['JetBrains_Mono'] text-[10px] sm:text-[11px] text-[#4A4843] font-semibold tracking-wider hidden sm:inline">
                    ~/dev-verse/moazzam.tsx
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/55 backdrop-blur-sm border border-white/75 font-['JetBrains_Mono'] text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-emerald-950">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700" />
                  </span>
                  <span>Available for Projects</span>
                </div>
              </div>

              {/* Ambient Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-[440px] h-[440px] rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(4, 120, 87, 0.16) 0%, rgba(6, 78, 59, 0.05) 45%, transparent 72%)",
                }}
              />

              {/* HERO BODY */}
              <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-12 items-stretch">
                {/* LEFT COLUMN */}
                <div className="md:col-span-7 xl:col-span-7 flex flex-col justify-center pl-6 sm:pl-10 xl:pl-12 pr-6 md:pr-2 pt-6 sm:pt-8 pb-5 md:pb-8 xl:pb-10 min-w-0">
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/55 backdrop-blur-sm border border-white/75 text-emerald-950 font-['JetBrains_Mono'] text-[11px] xl:text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs"
                  >
                    <Code2 className="w-3.5 h-3.5 text-[#FF5A36]" />
                    <Typewriter text="AI-Augmented Web Developer" delay={45} />
                  </motion.div>

                  <h1 className="text-4xl sm:text-5xl xl:text-[62px] 2xl:text-7xl font-black tracking-tight font-['Space_Grotesk'] leading-none mb-3 text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 whitespace-nowrap">
                    <InteractiveTitle
                      text="DEV VERSE"
                      reduceMotion={reduceMotion}
                    />
                  </h1>

                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.34 }}
                    className="font-['JetBrains_Mono'] text-xs sm:text-sm xl:text-[15px] uppercase tracking-wider text-emerald-950 font-bold mb-3.5"
                  >
                    FULL-STACK &amp; AI DEVELOPER · MOAZZAM BUTT
                  </motion.p>

                  <motion.p
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 10, filter: "blur(6px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, delay: 0.45 }}
                    className="max-w-2xl font-['Space_Grotesk'] text-lg sm:text-xl xl:text-2xl font-semibold text-[#1E1D1B] leading-relaxed mb-6"
                  >
                    Crafting modern web apps, intelligent AI tools, and clean
                    interfaces with{" "}
                    <span className="text-emerald-800 font-bold">
                      precision.
                    </span>
                  </motion.p>

                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.56 }}
                    className="flex flex-wrap items-center gap-3"
                  >
                    <motion.a
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      href="#projects"
                      onClick={(e) => handleScrollTo(e, "projects")}
                      className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#FF5A36] text-white font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest hover:bg-[#E54825] transition-all shadow-[0_10px_24px_rgba(255,90,54,0.32)] hover:shadow-[0_14px_28px_rgba(255,90,54,0.42)]"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-white/90" />
                      <span>Explore Projects</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </motion.a>

                    <motion.a
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      href="#contact"
                      onClick={(e) => handleScrollTo(e, "contact")}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/55 backdrop-blur-sm border border-white/75 text-[#141413] font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest hover:border-[#FF5A36] hover:text-[#D94322] hover:bg-white/85 transition-all shadow-2xs"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#FF5A36]" />
                      <span>Let&apos;s Talk</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* RIGHT COLUMN: PORTRAIT STAGE */}
                <div className="md:col-span-5 xl:col-span-5 relative flex items-end justify-center pt-4 md:pt-5 px-4 sm:px-6 md:pr-8 md:pl-0 overflow-hidden min-h-[290px] sm:min-h-[340px] md:min-h-[380px]">
                  <motion.span
                    aria-hidden="true"
                    style={
                      reduceMotion ? undefined : { rotate: asteriskRotate }
                    }
                    className="hidden sm:inline-block absolute top-4 right-6 z-20 font-['JetBrains_Mono'] text-3xl xl:text-4xl font-black text-[#FF5A36]/85 select-none pointer-events-none"
                  >
                    *
                  </motion.span>

                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[225px] sm:w-[255px] xl:w-[285px] h-[82%] rounded-t-full border-t border-x border-white/60 bg-gradient-to-b from-white/30 via-emerald-800/[0.06] to-transparent pointer-events-none"
                  />

                  <motion.div
                    aria-hidden="true"
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-[15%] left-1/2 -translate-x-1/2 w-52 h-52 sm:w-60 sm:h-60 xl:w-68 xl:h-68 rounded-full border border-dashed border-emerald-800/30 pointer-events-none"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FF5A36] shadow-[0_0_8px_rgba(255,90,54,0.75)]" />
                  </motion.div>

                  <motion.div
                    initial={
                      reduceMotion ? false : { opacity: 0, y: 28, scale: 0.96 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.8,
                      delay: 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={reduceMotion ? undefined : { x: portraitShiftX }}
                    className="relative z-10 w-full flex items-end justify-center select-none"
                  >
                    <motion.img
                      src="/profile.png"
                      alt="Moazzam Butt"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      whileHover={reduceMotion ? undefined : { scale: 1.025 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      className="w-auto max-w-full h-[290px] sm:h-[340px] md:h-[370px] xl:h-[415px] object-contain object-bottom origin-bottom drop-shadow-[0_18px_26px_rgba(6,24,18,0.24)] transform-gpu"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Bottom Status Strip inside Hero Card */}
              <div className="relative z-20 px-5 sm:px-7 py-2 border-t border-white/50 bg-white/25 backdrop-blur-sm flex flex-wrap items-center justify-between gap-2 text-[10px] font-['JetBrains_Mono'] text-[#4A4843]">
                <span className="flex items-center gap-1.5 font-medium">
                  <Terminal className="w-3 h-3 text-emerald-800" />
                  <span>branch: main · hover heading to decrypt</span>
                </span>
                <span className="text-emerald-950 font-semibold">
                  PORTFOLIO // 2026
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ARCHITECTURAL STUDIO TELEMETRY FOOTER */}
      <div className="-mx-4 sm:-mx-8 lg:-mx-10 relative mt-3 z-20 border-t border-white/55 bg-[#FAF8F3]/35 backdrop-blur-md">
        <div className="max-w-[1440px] 2xl:max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-10 h-10 md:h-11 flex items-center justify-between gap-4 font-['JetBrains_Mono'] text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#4A4843]">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#FF5A36]" />
            <span className="font-semibold text-[#141413]">
              31.5204° N, 74.3587° E
            </span>
            <span className="hidden sm:inline text-[#5C5952]">· LAHORE</span>
          </div>

          <button
            type="button"
            onClick={(e) => handleScrollTo(e, "about")}
            className="group inline-flex items-center gap-2 text-[#141413] hover:text-[#FF5A36] font-semibold transition-colors cursor-pointer"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#FF5A36] group-hover:translate-y-0.5 transition-transform" />
          </button>

          <div className="hidden md:flex items-center gap-2 text-[#4A4843]">
            <span>SYS //</span>
            <span className="text-emerald-950 font-semibold">
              REACT · AI · 3D
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;