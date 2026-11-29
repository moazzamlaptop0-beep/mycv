import { useState, useEffect } from "react";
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
  ShoppingBag,
  Layers,
  Sparkles,
} from "lucide-react";
import TechCarousel from "./TechCarousel";
import Scene3D from "./Scene3D";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}=+*^?#01";

const DEV_STATS = [
  { label: "Role", value: "Systems Limited Intern" },
  { label: "Focus", value: "Frontend Developer" },
];

const LATEST_SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Tailwind",
  "DaisyUI",
  "Framer Motion",
  "MUI",
  "React Router",
  "TanStack",
  "Three.js / R3F",
  "Spline",
  "React Flow",
  "Leaflet",
  "Python",
  "FastAPI",
  "Gemini API",
  ".NET / SignalR",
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

const FEATURED_CARDS = [
  {
    code: "PROJECT 01",
    title: "SKIN DISEASE AI HUB",
    desc: "Deep learning skin screening & doctor recommendation platform.",
    stack: "React, FastAPI, TensorFlow",
    badge: "AI",
    targetId: "project-ai-skin-disease-detection",
    image: "/project-1-skin-ai.jpg",
    previewStyle:
      "radial-gradient(circle at 30% 30%, rgba(16,185,129,0.28), transparent 60%), linear-gradient(135deg, #071310 0%, #09090b 100%)",
  },
  {
    code: "PROJECT 02",
    title: "IVR & FLOW MONITOR",
    desc: "Automated IVR backend demo & real-time React Flow dashboard.",
    stack: "React Flow, Node.js, APIs",
    badge: "RF",
    targetId: "project-automated-ivr-dashboard",
    image: "/project-2-skin-ai.jpg",
    previewStyle:
      "radial-gradient(circle at 70% 25%, rgba(34,211,238,0.24), transparent 60%), linear-gradient(135deg, #061318 0%, #09090b 100%)",
  },
  {
    code: "PROJECT 03",
    title: "NIKE STOREFRONT UI",
    desc: "Dynamic e-commerce storefront featuring masked video typography & motion.",
    stack: "React, Tailwind, Framer Motion",
    badge: "UI",
    targetId: "project-nike-storefront-ui",
    image: "/project-3-skin-ai.jpg",
    previewStyle:
      "radial-gradient(circle at 50% 20%, rgba(52,211,153,0.24), transparent 60%), linear-gradient(135deg, #081512 0%, #09090b 100%)",
  },
];

const CONTOUR_PATHS = [
  "M -120 190 C 220 90, 460 320, 820 180 C 1120 60, 1340 240, 1620 140",
  "M -120 275 C 260 175, 520 390, 880 250 C 1180 135, 1380 310, 1620 215",
  "M -120 365 C 210 285, 490 450, 860 330 C 1160 230, 1390 385, 1620 295",
  "M -120 460 C 280 375, 560 530, 920 420 C 1210 330, 1410 460, 1620 385",
  "M -120 555 C 240 480, 520 615, 890 510 C 1180 425, 1400 545, 1620 475",
];

const jumpToElement = (targetId) => {
  const el = document.getElementById(targetId);
  if (!el) return;

  const headerOffset = 96;
  const targetTop =
    el.getBoundingClientRect().top + window.scrollY - headerOffset;

  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: "smooth",
  });
};

const scrollToProject = (e, targetId) => {
  e.preventDefault();
  window.history.replaceState(null, "", `#${targetId}`);

  window.dispatchEvent(
    new CustomEvent("portfolio:focus-project", { detail: { id: targetId } })
  );

  jumpToElement(targetId);

  setTimeout(() => jumpToElement(targetId), 260);
};

const ScrambleText = ({ text, className = "", startDelay = 0, speed = 32 }) => {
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
  const [currentText, setCurrentText] = useState(reduceMotion ? text : "");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timeout = setTimeout(() => {
      if (currentIndex < text.length) {
        setCurrentText((prev) => prev + text[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [currentIndex, delay, text, reduceMotion]);

  return (
    <span className="inline-flex items-center">
      {currentText}
      <motion.span
        aria-hidden="true"
        className="ml-[3px] inline-block w-[6px] h-[12px] bg-emerald-400"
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

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 55, damping: 26 });
  const springY = useSpring(mouseY, { stiffness: 55, damping: 26 });

  const parallaxX = useTransform(springX, [0, 1200], [18, -18]);
  const parallaxY = useTransform(springY, [0, 800], [14, -14]);

  const spotlightBg = useTransform(
    [springX, springY],
    ([x, y]) =>
      `radial-gradient(540px circle at ${x}px ${y}px, rgba(16,185,129,0.11), rgba(34,211,238,0.04) 44%, transparent 72%)`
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
      className="min-h-screen flex flex-col justify-between relative px-6 pt-24 pb-0 overflow-hidden bg-[#030303] text-white"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* 1. Soft 3D Layer */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <Scene3D />
      </div>

      {/* 2. Sweeping Diagonal Auroral Ribbons */}
      <motion.div
        aria-hidden="true"
        className="absolute -top-24 left-[15%] w-[780px] h-[360px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(110deg, rgba(16,185,129,0.14), rgba(34,211,238,0.08), transparent 72%)",
          filter: "blur(54px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [-25, 35, -25],
                y: [0, 18, 0],
                rotate: [-6, 4, -6],
              }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 right-[8%] w-[720px] h-[340px] rounded-full z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(245deg, rgba(20,184,166,0.12), rgba(16,185,129,0.07), transparent 74%)",
          filter: "blur(60px)",
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [30, -30, 30],
                y: [12, -16, 12],
                scale: [1, 1.06, 1],
              }
        }
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3. Animated Topographic Contour Waves with Parallax */}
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
          className="w-full h-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="contourGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(16,185,129,0.04)" />
              <stop offset="45%" stopColor="rgba(52,211,153,0.22)" />
              <stop offset="75%" stopColor="rgba(34,211,238,0.16)" />
              <stop offset="100%" stopColor="rgba(16,185,129,0.03)" />
            </linearGradient>
          </defs>

          {CONTOUR_PATHS.map((d, index) => (
            <motion.path
              key={index}
              d={d}
              stroke="url(#contourGrad)"
              strokeWidth={index % 2 === 0 ? "1.25" : "0.9"}
              initial={reduceMotion ? false : { pathLength: 0.75, opacity: 0.45 }}
              animate={
                reduceMotion
                  ? undefined
                  : {
                      y: [0, index % 2 === 0 ? -12 : 12, 0],
                      opacity: [0.45, 0.85, 0.45],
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

      {/* 4. Cursor-Reactive Spotlight */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none hidden md:block"
          style={{ background: spotlightBg }}
        />
      )}

      {/* 5. Top & Bottom Edge Vignettes */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#030303] to-transparent z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-[#030303] via-[#030303]/75 to-transparent z-10 pointer-events-none"
      />

      {/* Main Dashboard Hero Container */}
      <div className="relative z-20 w-full max-w-6xl mx-auto my-auto py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Rail */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-4"
          >
            <div className="rounded-2xl bg-[#09090b]/90 border border-white/[0.09] p-4 backdrop-blur-xl shadow-xl">
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 mb-2.5">
                DEV STATS
              </p>
              <div className="space-y-1.5 font-['JetBrains_Mono'] text-[11px] text-zinc-300">
                {DEV_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between gap-2"
                  >
                    <span className="text-zinc-500">{stat.label}:</span>
                    <span className="text-zinc-100 font-medium text-right">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#09090b]/90 border border-white/[0.09] p-4 backdrop-blur-xl shadow-xl">
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 mb-3">
                LATEST SKILLS
              </p>
              <div className="flex flex-wrap gap-1.5">
                {LATEST_SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] font-['JetBrains_Mono'] text-[10px] text-zinc-200 hover:border-emerald-400/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#09090b]/90 border border-white/[0.09] p-4 backdrop-blur-xl shadow-xl">
              <p className="font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 mb-3">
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
                      className="group flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-emerald-400/45 hover:bg-emerald-500/[0.07] transition-all"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <div className="min-w-0">
                          <p className="font-['JetBrains_Mono'] text-[11px] font-medium text-zinc-100 group-hover:text-emerald-300 transition-colors">
                            {item.label}
                          </p>
                          <p className="font-['JetBrains_Mono'] text-[9px] text-zinc-500 truncate">
                            {item.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-emerald-300 shrink-0 transition-colors" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.aside>

          {/* Right Main Area */}
          <div className="lg:col-span-9 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="flex flex-col sm:flex-row sm:items-center gap-5 rounded-3xl bg-[#09090b]/80 border border-white/[0.08] p-5 sm:p-6 backdrop-blur-xl"
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full p-[2px] bg-gradient-to-br from-emerald-400 via-teal-300 to-emerald-700 shadow-lg shadow-emerald-950/40">
                <div className="w-full h-full rounded-full bg-zinc-950 overflow-hidden flex items-center justify-center relative">
                  <span className="text-2xl font-black text-emerald-300 font-['Space_Grotesk']">
                    DV
                  </span>
                  <img
                    src="/profile.png"
                    alt="Moazzam Butt"
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-400/25 text-emerald-300 font-['JetBrains_Mono'] text-[10px] tracking-wider uppercase mb-2">
                  <Code2 className="w-3 h-3" />
                  <Typewriter text="AI-Augmented Web Developer" delay={50} />
                </div>

                <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white font-['Space_Grotesk'] leading-none mb-2">
                  <ScrambleText text="DEV VERSE" startDelay={220} speed={30} />
                  <span className="text-emerald-400 font-light"> //</span>
                </h1>

                <p className="font-['JetBrains_Mono'] text-xs sm:text-sm uppercase tracking-wider text-zinc-200 font-semibold mb-1">
                  FULL-STACK &amp; AI DEVELOPER · MOAZZAM BUTT
                </p>
                <p className="text-xs sm:text-sm text-zinc-400">
                  Crafting modern web apps, intelligent AI tools, and clean
                  interfaces with precision.
                </p>
              </div>
            </motion.div>

            {/* 3-Column Featured Showcase Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              {FEATURED_CARDS.map((card, idx) => (
                <a
                  key={card.code}
                  href={`#${card.targetId}`}
                  onClick={(e) => scrollToProject(e, card.targetId)}
                  className="group rounded-2xl bg-[#09090b]/90 hover:bg-[#0d0e11] border border-white/[0.09] hover:border-emerald-400/45 p-4 transition-all duration-300 flex flex-col justify-between shadow-xl cursor-pointer"
                >
                  <div>
                    <div
                      style={{ background: card.previewStyle }}
                      className="relative h-28 rounded-xl border border-white/[0.07] mb-3.5 p-3 flex items-end justify-between overflow-hidden"
                    >
                      {card.image && (
                        <>
                          <img
                            src={card.image}
                            alt={card.title}
                            loading="eager"
                            decoding="async"
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                            }}
                            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />
                        </>
                      )}

                      <span className="relative z-10 inline-flex items-center gap-1.5 font-['JetBrains_Mono'] text-[9px] text-emerald-300/95 bg-black/65 backdrop-blur-sm px-2.5 py-1 rounded-md border border-white/[0.1]">
                        {idx === 0 && <Sparkles className="w-3 h-3" />}
                        {idx === 1 && <Terminal className="w-3 h-3" />}
                        {idx === 2 && <ShoppingBag className="w-3 h-3" />}
                        <span>{card.code}</span>
                      </span>

                      <span className="relative z-10 w-7 h-7 rounded-lg bg-black/65 backdrop-blur-sm border border-emerald-400/40 flex items-center justify-center font-['JetBrains_Mono'] text-[10px] font-bold text-emerald-300">
                        {card.badge}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h2 className="text-sm font-bold text-white font-['Space_Grotesk'] tracking-tight group-hover:text-emerald-300 transition-colors">
                        {card.title}
                      </h2>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-zinc-500 group-hover:text-emerald-300 transition-colors" />
                    </div>

                    <p className="text-xs text-zinc-400 leading-relaxed mb-3">
                      {card.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-white/[0.06] font-['JetBrains_Mono'] text-[10px] text-zinc-400 flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{card.stack}</span>
                  </div>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Tech Carousel */}
      <div className="w-full relative z-20 mt-4 mb-2">
        <TechCarousel />
      </div>
    </section>
  );
};

export default Hero;