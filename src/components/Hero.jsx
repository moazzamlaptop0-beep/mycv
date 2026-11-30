import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

import {
  Code2,
  ArrowUpRight,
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
} from "lucide-react";

import Scene3D from "./Scene3D";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}=+*^?#01";

const DEV_STATS = [
  { label: "Role", value: "Systems Limited Intern" },
  { label: "Focus", value: "Frontend Developer" },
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

// Progressive SVG clip-path write animation with GSAP (safe on <text> elements)
const DescriptionStrokeWrite = ({ reduceMotion }) => {
  const clipRect1Ref = useRef(null);
  const clipRect2Ref = useRef(null);
  const tipRef = useRef(null);

  const line1 =
    "Crafting modern web apps, intelligent AI tools, and clean interfaces with";
  const line2 = "precision.";

  useEffect(() => {
    const r1 = clipRect1Ref.current;
    const r2 = clipRect2Ref.current;
    const tip = tipRef.current;
    if (!r1 || !r2) return;

    const fullW1 = 816;
    const fullW2 = 160;

    if (reduceMotion) {
      r1.setAttribute("width", String(fullW1));
      r2.setAttribute("width", String(fullW2));
      if (tip) tip.style.opacity = "0";
      return;
    }

    r1.setAttribute("width", "0");
    r2.setAttribute("width", "0");

    const p1 = { w: 0 };
    const p2 = { w: 0 };

    const tl = gsap.timeline({ delay: 0.25 });

    tl.to(p1, {
      w: fullW1,
      duration: 2.15,
      ease: "power2.inOut",
      onUpdate: () => {
        r1.setAttribute("width", String(p1.w));
        if (tip) {
          tip.setAttribute("cx", String(2 + p1.w));
          tip.setAttribute("cy", "25");
          tip.style.opacity = "0.9";
        }
      },
    }).to(p2, {
      w: fullW2,
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: () => {
        r2.setAttribute("width", String(p2.w));
        if (tip) {
          tip.setAttribute("cx", String(2 + p2.w));
          tip.setAttribute("cy", "59");
          tip.style.opacity = "0.9";
        }
      },
    });

    if (tip) {
      tl.to(tip, { opacity: 0, duration: 0.25, ease: "power1.out" });
    }

    return () => {
      tl.kill();
    };
  }, [reduceMotion]);

  return (
    <div className="relative w-full max-w-2xl select-none overflow-hidden">
      <svg
        viewBox="0 0 820 84"
        className="w-full h-auto block"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label={`${line1} ${line2}`}
      >
        <defs>
          <clipPath id="descClipLine1">
            <rect ref={clipRect1Ref} x="0" y="0" width="0" height="44" />
          </clipPath>
          <clipPath id="descClipLine2">
            <rect ref={clipRect2Ref} x="0" y="40" width="0" height="44" />
          </clipPath>
          <filter
            id="descTipGlow"
            x="-120%"
            y="-120%"
            width="340%"
            height="340%"
          >
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <text
          x="2"
          y="32"
          clipPath="url(#descClipLine1)"
          fontFamily="'Space Grotesk', sans-serif"
          fontSize="23"
          fontWeight="600"
          letterSpacing="-0.01em"
          fill="#141413"
        >
          {line1}
        </text>

        <text
          x="2"
          y="66"
          clipPath="url(#descClipLine2)"
          fontFamily="'Space Grotesk', sans-serif"
          fontSize="23"
          fontWeight="600"
          letterSpacing="-0.01em"
          fill="#141413"
        >
          {line2}
        </text>

        <circle
          ref={tipRef}
          cx="2"
          cy="25"
          r="2.4"
          fill="#047857"
          filter="url(#descTipGlow)"
          style={{ opacity: 0 }}
        />
      </svg>
    </div>
  );
};

const ScrambleText = ({
  text,
  className = "",
  startDelay = 0,
  speed = 32,
}) => {
  const reduceMotion = useReducedMotion();

  const [display, setDisplay] = useState(
    reduceMotion ? text : text.replace(/[^ ]/g, " ")
  );

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(text);
      return;
    }

    let iteration = 0;
    let intervalId;

    const totalIterations = text.length + 10;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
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

        iteration += 0.6;

        if (iteration >= totalIterations) {
          setDisplay(text);
          clearInterval(intervalId);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, startDelay, speed, reduceMotion]);

  return <span className={className}>{display}</span>;
};

const Typewriter = ({ text, delay = 65 }) => {
  const reduceMotion = useReducedMotion();

  const [currentText, setCurrentText] = useState(
    reduceMotion ? text : ""
  );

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
        animate={
          reduceMotion
            ? { opacity: 1 }
            : { opacity: [1, 1, 0, 0] }
        }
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 55,
    damping: 26,
  });

  const springY = useSpring(mouseY, {
    stiffness: 55,
    damping: 26,
  });

  const parallaxX = useTransform(springX, [0, 1200], [18, -18]);
  const parallaxY = useTransform(springY, [0, 800], [14, -14]);

  const spotlightBg = useTransform(
    [springX, springY],
    ([x, y]) =>
      `radial-gradient(560px circle at ${x}px ${y}px, rgba(4,120,87,0.14), rgba(20,20,19,0.03) 48%, transparent 74%)`
  );

  const handleMouseMove = (e) => {
    if (reduceMotion) return;

    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full max-w-full min-h-screen flex flex-col justify-between relative px-4 sm:px-8 lg:px-10 pt-20 md:pt-24 pb-0 overflow-x-clip bg-[#E7E4DD] text-[#141413]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700;900&display=swap');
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
            : {
                x: [-15, 25, -15],
                y: [0, 14, 0],
                rotate: [-6, 4, -6],
              }
        }
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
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
            : {
                x: [20, -20, 20],
                y: [10, -14, 10],
                scale: [1, 1.05, 1],
              }
        }
        transition={{
          duration: 19,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Topographic Charcoal & Emerald Contours */}
      <motion.div
        aria-hidden="true"
        style={
          reduceMotion
            ? undefined
            : {
                x: parallaxX,
                y: parallaxY,
                willChange: "transform",
              }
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
            <linearGradient
              id="contourGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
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
              initial={
                reduceMotion
                  ? false
                  : { pathLength: 0.85, opacity: 0.6 }
              }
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

      {/* Subtle Emerald & Warm Grey Spotlight Sheen */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none hidden md:block"
          style={{ background: spotlightBg }}
        />
      )}

      {/* Main Hero Container */}
      <div className="relative z-20 flex-1 w-full max-w-[1440px] 2xl:max-w-[1560px] mx-auto flex flex-col justify-center py-3 lg:py-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">

          {/* LEFT RAIL */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 flex flex-col justify-between gap-4 min-w-0"
          >
            {/* DEV STATS */}
            <div className="rounded-2xl bg-white border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)]">
              <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-2.5" />
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800 mb-2.5">
                DEV STATS
              </p>

              <div className="space-y-1.5 font-['JetBrains_Mono'] text-[11px] xl:text-xs text-[#141413]">
                {DEV_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-[#5C5952]">
                      {stat.label}:
                    </span>

                    <span className="text-emerald-950 font-semibold text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SKILLS */}
            <div className="flex-1 rounded-2xl bg-white border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)] flex flex-col justify-center">
              <div className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#141413] to-emerald-700 mb-2.5" />
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-800 mb-3">
                LATEST SKILLS
              </p>

              <div className="flex flex-wrap gap-1.5">
                {LATEST_SKILLS.map((skill) => {
                  const SkillIcon = skill.icon;

                  return (
                    <span
                      key={skill.name}
                      className="group inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white border border-emerald-900/15 shadow-[0_2px_6px_rgba(20,20,19,0.04)] font-['JetBrains_Mono'] text-[10px] xl:text-[11px] font-semibold text-[#141413] hover:border-emerald-700/60 hover:bg-emerald-50/70 hover:-translate-y-0.5 transition-all"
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

            {/* CONNECT */}
            <div className="rounded-2xl bg-white border border-emerald-900/20 p-4 xl:p-5 backdrop-blur-xl shadow-[0_8px_28px_rgba(6,24,18,0.06)]">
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
                      className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-white border border-emerald-900/15 hover:border-emerald-700/60 hover:bg-emerald-50/70 transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-emerald-800 shrink-0" />

                        <div className="min-w-0">
                          <p className="font-['JetBrains_Mono'] text-[11px] font-semibold text-[#141413] group-hover:text-emerald-800 transition-colors">
                            {item.label}
                          </p>

                          <p className="font-['JetBrains_Mono'] text-[9px] text-[#5C5952] truncate">
                            {item.handle}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-3.5 h-3.5 text-[#5C5952] group-hover:text-emerald-800 shrink-0 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.aside>

          {/* RIGHT MAIN AREA */}
          <div className="lg:col-span-9 flex min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="relative w-full min-w-0 flex flex-col md:flex-row md:items-center gap-6 sm:gap-10 xl:gap-14 rounded-3xl bg-white border border-emerald-900/20 p-6 sm:p-10 xl:p-14 backdrop-blur-xl shadow-[0_12px_36px_rgba(6,24,18,0.08)] overflow-hidden"
            >
              {/* Soft Emerald Glow inside Main Hero Card */}
              <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 w-80 h-80 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(4, 120, 87, 0.14) 0%, rgba(6, 78, 59, 0.06) 45%, transparent 72%)",
                }}
              />

              {/* PROFILE IMAGE */}
              <div className="relative w-32 h-32 sm:w-44 sm:h-44 xl:w-52 xl:h-52 shrink-0 rounded-full p-[3px] bg-gradient-to-br from-[#07120E] via-emerald-700 to-emerald-950 shadow-[0_14px_34px_rgba(6,24,18,0.22)]">
                <div className="w-full h-full rounded-full bg-white p-[3px] overflow-hidden flex items-center justify-center relative">
                  <div className="w-full h-full rounded-full overflow-hidden relative bg-white flex items-center justify-center">
                    <span className="text-4xl xl:text-5xl font-black text-[#141413] font-['Space_Grotesk']">
                      DV
                    </span>

                    <img
                      src="/profile.png"
                      alt="Moazzam Butt"
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 w-full h-full object-cover object-[50%_18%] scale-[1.22] transform-gpu"
                    />
                  </div>
                </div>
              </div>

              {/* PROFILE CONTENT */}
              <div className="relative flex-1 min-w-0 rounded-2xl bg-white p-2 sm:p-6 overflow-hidden">
                {/* ASTERISK */}
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute top-[28%] right-[22%] font-['JetBrains_Mono'] text-2xl xl:text-3xl font-black text-emerald-800 select-none pointer-events-none"
                >
                  *
                </span>

                <div className="relative z-10 min-w-0">
                  {/* BADGE */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-emerald-800/35 text-emerald-950 font-['JetBrains_Mono'] text-[11px] xl:text-xs font-bold tracking-wider uppercase mb-4 shadow-2xs">
                    <Code2 className="w-3.5 h-3.5 text-emerald-800" />

                    <Typewriter
                      text="AI-Augmented Web Developer"
                      delay={50}
                    />
                  </div>

                  {/* HEADING */}
                  <h1 className="text-4xl sm:text-6xl xl:text-7xl font-black tracking-tight font-['Space_Grotesk'] leading-none mb-3 text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700">
                    <ScrambleText text="DEV VERSE" startDelay={180} speed={28} />
                  </h1>

                  {/* SUBTITLE */}
                  <p className="font-['JetBrains_Mono'] text-xs sm:text-sm xl:text-base uppercase tracking-wider text-emerald-900 font-bold mb-2.5">
                    FULL-STACK &amp; AI DEVELOPER · MOAZZAM BUTT
                  </p>

                  {/* DESCRIPTION — GSAP CLIP-PATH WRITE ANIMATION */}
                  <DescriptionStrokeWrite reduceMotion={reduceMotion} />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= FULL-WIDTH BLACK-GREEN BOTTOM RIBBON BAND ================= */}
      <div
        aria-hidden="true"
        className="-mx-4 sm:-mx-8 lg:-mx-10 relative h-12 md:h-14 mt-6 z-20 overflow-hidden border-y border-emerald-500/25 shadow-[0_-8px_24px_rgba(6,24,18,0.18)]"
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
      </div>
    </section>
  );
};

export default Hero;