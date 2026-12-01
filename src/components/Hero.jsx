import { useState, useEffect, useRef } from "react";
import {
  motion,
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
  { name: "HTML", icon: FileCode2, color: "text-orange-700" },
  { name: "CSS", icon: Palette, color: "text-sky-700" },
  { name: "JavaScript", icon: Braces, color: "text-amber-700" },
  { name: "TypeScript", icon: FileType2, color: "text-blue-700" },
  { name: "React", icon: Atom, color: "text-cyan-700" },
  { name: "Tailwind", icon: Wind, color: "text-teal-700" },
  { name: "DaisyUI", icon: Component, color: "text-emerald-700" },
  { name: "Framer Motion", icon: Sparkles, color: "text-purple-700" },
  { name: "MUI", icon: LayoutGrid, color: "text-indigo-700" },
  { name: "React Router", icon: Compass, color: "text-rose-700" },
  { name: "TanStack", icon: Database, color: "text-amber-800" },
  { name: "Three.js / R3F", icon: Box, color: "text-zinc-800" },
  { name: "Spline", icon: Shapes, color: "text-pink-700" },
  { name: "React Flow", icon: Workflow, color: "text-emerald-800" },
  { name: "Leaflet", icon: MapPin, color: "text-green-700" },
  { name: "Python", icon: Terminal, color: "text-yellow-800" },
  { name: "FastAPI", icon: Zap, color: "text-teal-800" },
  { name: "Gemini API", icon: Bot, color: "text-violet-700" },
  { name: ".NET / SignalR", icon: Server, color: "text-indigo-800" },
];

const SKILLS_ROW_1 = LATEST_SKILLS.slice(0, 10);
const SKILLS_ROW_2 = LATEST_SKILLS.slice(10);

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

const RIBBON_ITEMS = [
  "SYSTEMS LIMITED INTERN",
  "AI-AUGMENTED WEB DEVELOPER",
  "REACT & THREE.JS",
  "FASTAPI & GEMINI API",
  "UI MOTION ENGINEERING",
  "FULL-STACK ARCHITECTURE",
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
        className="ml-[3px] inline-block w-[6px] h-[12px] bg-emerald-800"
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

const SkillMarqueeRow = ({ items, reverse = false, reduceMotion }) => {
  const loopItems = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`flex gap-1.5 w-max ${
          reduceMotion
            ? "flex-wrap w-full"
            : reverse
            ? "hero-marquee-reverse"
            : "hero-marquee"
        }`}
      >
        {(reduceMotion ? items : loopItems).map((skill, idx) => {
          const SkillIcon = skill.icon;
          return (
            <span
              key={`${skill.name}-${idx}`}
              className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-emerald-900/15 shadow-[0_2px_6px_rgba(20,20,19,0.04)] font-['JetBrains_Mono'] text-[10px] xl:text-[11px] font-semibold text-[#141413] hover:border-emerald-700/60 hover:bg-emerald-50/70 hover:-translate-y-0.5 transition-all shrink-0"
            >
              <span className="w-4 h-4 rounded-md bg-[#F4F3EF] group-hover:bg-emerald-800/15 border border-[#141413]/12 flex items-center justify-center shrink-0 transition-colors">
                <SkillIcon
                  className={`w-2.5 h-2.5 ${skill.color}`}
                  strokeWidth={2.2}
                />
              </span>
              <span>{skill.name}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
};

const Hero = () => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);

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
      `radial-gradient(560px circle at ${x}px ${y}px, rgba(4,120,87,0.14), rgba(20,20,19,0.03) 48%, transparent 74%)`
  );

  // Subtle 3D tilt for main hero card + subtle portrait depth shift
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

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full max-w-full min-h-screen flex flex-col justify-between relative px-4 sm:px-8 lg:px-10 pt-20 md:pt-24 pb-0 overflow-x-clip bg-[#E7E4DD] text-[#141413]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;900&display=swap');

        @keyframes heroMarqueeLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes heroMarqueeRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        @keyframes heroRibbonSlide {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes heroBeamSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(220%); }
        }

        .hero-marquee {
          animation: heroMarqueeLeft 22s linear infinite;
        }
        .hero-marquee-reverse {
          animation: heroMarqueeRight 25s linear infinite;
        }
        .hero-marquee:hover,
        .hero-marquee-reverse:hover {
          animation-play-state: paused;
        }

        .hero-ribbon-track {
          animation: heroRibbonSlide 28s linear infinite;
        }
        .hero-ribbon-track:hover {
          animation-play-state: paused;
        }

        .hero-border-beam {
          animation: heroBeamSweep 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-20 mix-blend-multiply pointer-events-none">
        <Scene3D />
      </div>

      {/* Black-Green & Warm Grey Ambient Ribbons */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-20 -left-16 w-[740px] h-[380px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 35% 35%, rgba(4, 120, 87, 0.16), rgba(6, 78, 59, 0.1) 52%, transparent 76%)",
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
            "radial-gradient(ellipse 58% 50% at 60% 55%, rgba(4, 120, 87, 0.15), rgba(20, 20, 19, 0.08) 54%, transparent 76%)",
          filter: "blur(52px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : { x: [20, -20, 20], y: [10, -14, 10], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Topographic Charcoal & Emerald Contours */}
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
          className="w-full h-full opacity-70"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="contourGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(20,20,19,0.09)" />
              <stop offset="48%" stopColor="rgba(4,120,87,0.28)" />
              <stop offset="100%" stopColor="rgba(20,20,19,0.09)" />
            </linearGradient>
          </defs>

          {CONTOUR_PATHS.map((d, index) => (
            <motion.path
              key={index}
              d={d}
              stroke="url(#contourGrad)"
              strokeWidth={index % 2 === 0 ? "1.35" : "1"}
              initial={reduceMotion ? false : { pathLength: 0.85, opacity: 0.6 }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, index % 2 === 0 ? -12 : 12, 0],
                      opacity: [0.5, 0.82, 0.5],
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

      {/* Subtle Emerald Spotlight Sheen */}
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
        className="relative z-20 flex-1 w-full max-w-[1440px] 2xl:max-w-[1560px] mx-auto flex flex-col justify-center py-4 lg:py-6"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-7 items-stretch">
          {/* LEFT RAIL */}
          <aside className="lg:col-span-4 xl:col-span-3 flex flex-col justify-between gap-4 min-w-0">
            {/* DEV STATS */}
            <motion.div
              custom={0}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              className="relative overflow-hidden rounded-2xl bg-[#FAF8F3]/95 border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)] hover:border-emerald-800/45 transition-colors"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700" />
                <span className="inline-flex items-center gap-1.5 text-[9px] font-['JetBrains_Mono'] font-semibold text-emerald-800 bg-emerald-800/10 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                  ONLINE
                </span>
              </div>

              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800 mb-2.5">
                DEV STATS
              </p>

              <div className="space-y-1.5 font-['JetBrains_Mono'] text-[11px] xl:text-xs text-[#141413]">
                {DEV_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#5C5952]">{stat.label}:</span>
                    <span className="text-emerald-950 font-semibold text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* SKILLS — DUAL-ROW AUTO-SCROLLING MARQUEE */}
            <motion.div
              custom={1}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              className="rounded-2xl bg-[#FAF8F3]/95 border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)] hover:border-emerald-800/45 transition-colors flex flex-col justify-center overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div>
                  <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-2" />
                  <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800">
                    TECH STACK // {LATEST_SKILLS.length}
                  </p>
                </div>
                <span className="font-['JetBrains_Mono'] text-[9px] text-[#5C5952]">
                  hover to pause
                </span>
              </div>

              <div className="space-y-1.5 -mx-1">
                <SkillMarqueeRow
                  items={SKILLS_ROW_1}
                  reduceMotion={reduceMotion}
                />
                <SkillMarqueeRow
                  items={SKILLS_ROW_2}
                  reverse
                  reduceMotion={reduceMotion}
                />
              </div>
            </motion.div>

            {/* CONNECT */}
            <motion.div
              custom={2}
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={leftCardVariants}
              className="rounded-2xl bg-[#FAF8F3]/95 border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)] hover:border-emerald-800/45 transition-colors"
            >
              <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-2.5" />
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800 mb-3">
                CONNECT
              </p>

              <div className="space-y-2">
                {CONNECT_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      title={item.handle}
                      className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-white border border-emerald-900/15 hover:border-emerald-700/60 hover:bg-emerald-50/70 hover:translate-x-1 transition-all duration-200"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-emerald-800 shrink-0 group-hover:scale-110 transition-transform" />
                        <div className="min-w-0">
                          <p className="font-['JetBrains_Mono'] text-[11px] font-semibold text-[#141413] group-hover:text-emerald-800 transition-colors">
                            {item.label}
                          </p>
                          <p className="font-['JetBrains_Mono'] text-[9px] text-[#5C5952] truncate">
                            {item.handle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-3.5 h-3.5 text-[#5C5952] group-hover:text-emerald-800 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-transform" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </aside>

          {/* RIGHT MAIN HERO CARD (TEXT LEFT + CUTOUT PORTRAIT RIGHT) */}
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
              className="relative w-full min-w-0 flex flex-col justify-between rounded-3xl bg-[#FAF8F3] border border-emerald-900/20 backdrop-blur-xl shadow-[0_18px_46px_rgba(6,24,18,0.09)] overflow-hidden"
            >
              {/* Animated Top Emerald Border Beam */}
              {!reduceMotion && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] overflow-hidden z-30 pointer-events-none"
                >
                  <div className="hero-border-beam w-1/3 h-full bg-gradient-to-r from-transparent via-emerald-600 to-transparent opacity-80" />
                </div>
              )}

              {/* Terminal Window Chrome */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-3 border-b border-[#141413]/10 bg-[#ECE9E1]/80 relative z-20">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-600/75" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/80" />
                  <span className="ml-2 font-['JetBrains_Mono'] text-[10px] sm:text-[11px] text-[#5C5952] font-medium tracking-wider hidden sm:inline">
                    ~/dev-verse/moazzam.tsx
                  </span>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F3] border border-emerald-800/25 font-['JetBrains_Mono'] text-[9px] sm:text-[10px] font-semibold uppercase tracking-widest text-emerald-900">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-700" />
                  </span>
                  <span>Available for Projects</span>
                </div>
              </div>

              {/* Soft Emerald Ambient Glow Behind Portrait Area */}
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-[440px] h-[440px] rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(4, 120, 87, 0.16) 0%, rgba(6, 78, 59, 0.06) 45%, transparent 72%)",
                }}
              />

              {/* ================= HERO BODY: LEFT CONTENT + RIGHT CUTOUT PORTRAIT ================= */}
              <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-12 items-stretch">
                {/* LEFT COLUMN: TYPOGRAPHY + CTA */}
                <div className="md:col-span-7 xl:col-span-7 flex flex-col justify-center pl-6 sm:pl-10 xl:pl-12 pr-6 md:pr-2 pt-8 sm:pt-10 pb-6 md:pb-10 xl:pb-12 min-w-0">
                  {/* BADGE */}
                  <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-800/30 text-emerald-950 font-['JetBrains_Mono'] text-[11px] xl:text-xs font-bold tracking-wider uppercase mb-5 shadow-2xs"
                  >
                    <Code2 className="w-3.5 h-3.5 text-emerald-800" />
                    <Typewriter text="AI-Augmented Web Developer" delay={45} />
                  </motion.div>

                  {/* HEADING */}
                  <h1 className="text-4xl sm:text-5xl xl:text-[64px] 2xl:text-7xl font-black tracking-tight font-['Space_Grotesk'] leading-none mb-3.5 text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 whitespace-nowrap">
                    <InteractiveTitle
                      text="DEV VERSE"
                      reduceMotion={reduceMotion}
                    />
                  </h1>

                  {/* SUBTITLE */}
                  <motion.p
                    initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.34 }}
                    className="font-['JetBrains_Mono'] text-xs sm:text-sm xl:text-[15px] uppercase tracking-wider text-emerald-900 font-bold mb-4"
                  >
                    FULL-STACK &amp; AI DEVELOPER · MOAZZAM BUTT
                  </motion.p>

                  {/* DESCRIPTION — ORIGINAL WIDE FLOW */}
                  <motion.p
                    initial={
                      reduceMotion
                        ? false
                        : { opacity: 0, y: 10, filter: "blur(6px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.65, delay: 0.45 }}
                    className="max-w-2xl font-['Space_Grotesk'] text-lg sm:text-xl xl:text-2xl font-semibold text-[#2A2926] leading-relaxed mb-7"
                  >
                    Crafting modern web apps, intelligent AI tools, and clean
                    interfaces with{" "}
                    <span className="text-emerald-800">precision.</span>
                  </motion.p>

                  {/* ACTION ROW */}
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
                      className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#141413] text-[#FAF8F3] font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest hover:bg-emerald-800 transition-colors shadow-[0_10px_24px_rgba(6,24,18,0.18)]"
                    >
                      <FolderGit2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Explore Projects</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </motion.a>

                    <motion.a
                      whileHover={reduceMotion ? undefined : { y: -2 }}
                      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                      href="#contact"
                      onClick={(e) => handleScrollTo(e, "contact")}
                      className="group inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#141413]/15 text-[#141413] font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest hover:border-emerald-800 hover:text-emerald-900 transition-colors shadow-2xs"
                    >
                      <Mail className="w-3.5 h-3.5 text-emerald-800" />
                      <span>Let&apos;s Talk</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  </motion.div>
                </div>

                {/* RIGHT COLUMN: BACKGROUND-REMOVED PORTRAIT STAGE (FLUSH TO BOTTOM) */}
                <div className="md:col-span-5 xl:col-span-5 relative flex items-end justify-center pt-4 md:pt-6 px-4 sm:px-6 md:pr-8 md:pl-0 overflow-hidden min-h-[320px] sm:min-h-[370px] md:min-h-[430px]">
                  {/* Cursor-Reactive Spinning Asterisk Top-Right */}
                  <motion.span
                    aria-hidden="true"
                    style={
                      reduceMotion ? undefined : { rotate: asteriskRotate }
                    }
                    className="hidden sm:inline-block absolute top-5 right-6 z-20 font-['JetBrains_Mono'] text-3xl xl:text-4xl font-black text-emerald-800/80 select-none pointer-events-none"
                  >
                    *
                  </motion.span>

                  {/* Architectural Emerald Studio Arch Backdrop Behind Person */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[235px] sm:w-[270px] xl:w-[300px] h-[82%] rounded-t-full border-t border-x border-emerald-900/15 bg-gradient-to-b from-emerald-800/[0.11] via-emerald-900/[0.04] to-transparent pointer-events-none"
                  />

                  {/* Subtle Rotating Dashed Halo Ring Behind Shoulders */}
                  <motion.div
                    aria-hidden="true"
                    animate={reduceMotion ? undefined : { rotate: 360 }}
                    transition={{
                      duration: 32,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute top-[16%] left-1/2 -translate-x-1/2 w-56 h-56 sm:w-64 sm:h-64 xl:w-72 xl:h-72 rounded-full border border-dashed border-emerald-800/25 pointer-events-none"
                  >
                    <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-700/80 shadow-[0_0_8px_rgba(4,120,87,0.7)]" />
                  </motion.div>

                  {/* Transparent Cutout Portrait (Anchored Flush to Bottom Border) */}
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
                      className="w-auto max-w-full h-[310px] sm:h-[360px] md:h-[400px] xl:h-[455px] object-contain object-bottom origin-bottom drop-shadow-[0_18px_26px_rgba(6,24,18,0.24)] transform-gpu"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Subtle Bottom Status Strip inside Hero Card */}
              <div className="relative z-20 px-5 sm:px-7 py-2.5 border-t border-[#141413]/10 bg-[#F4F2EC]/95 flex flex-wrap items-center justify-between gap-2 text-[10px] font-['JetBrains_Mono'] text-[#5C5952]">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-emerald-800" />
                  <span>branch: main · hover heading to decrypt</span>
                </span>
                <span className="text-emerald-900 font-semibold">
                  PORTFOLIO // 2026
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ================= FULL-WIDTH KINETIC BLACK-GREEN MARQUEE RIBBON ================= */}
      <div
        aria-hidden="true"
        className="-mx-4 sm:-mx-8 lg:-mx-10 relative h-12 md:h-14 mt-6 z-20 overflow-hidden border-y border-emerald-500/25 shadow-[0_-8px_24px_rgba(6,24,18,0.18)] flex items-center"
        style={{
          background:
            "linear-gradient(95deg, #07120E 0%, #09251B 28%, #064E3B 58%, #047857 82%, #081812 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 120% at 52% 50%, rgba(16, 185, 129, 0.35), transparent 72%)",
          }}
        />
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#141413] via-emerald-400/70 to-[#141413]" />
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-950 via-emerald-600/80 to-emerald-950" />

        <div
          className={`relative z-10 flex items-center gap-8 w-max ${
            reduceMotion ? "" : "hero-ribbon-track"
          }`}
        >
          {[
            ...RIBBON_ITEMS,
            ...RIBBON_ITEMS,
            ...RIBBON_ITEMS,
            ...RIBBON_ITEMS,
          ].map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-8 font-['JetBrains_Mono'] text-[11px] md:text-xs font-semibold tracking-[0.22em] text-emerald-50/90 uppercase whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-emerald-400 text-xs">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;