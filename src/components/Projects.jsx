import React, { useState, useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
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
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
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
    icon: <Bot className="w-6 h-6 text-emerald-800" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-75 w-16">
        <div className="w-full h-1 bg-emerald-800/60 rounded-full" />
        <div className="w-3/4 h-1 bg-[#141413]/25 rounded-full" />
      </div>
    ),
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
    icon: <Activity className="w-6 h-6 text-teal-800" />,
    dataVisual: (
      <div className="flex gap-1 items-center opacity-75 h-4">
        <div className="w-2 h-2 bg-emerald-800 rounded-full" />
        <div className="w-7 h-[2px] bg-emerald-800/40" />
        <div className="w-2 h-2 bg-[#141413]/55 rounded-full" />
      </div>
    ),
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
    icon: <ShoppingBag className="w-6 h-6 text-emerald-800" />,
    dataVisual: (
      <div className="flex gap-1 items-end h-4 opacity-75">
        {[2, 4, 3, 5].map((h, i) => (
          <div
            key={i}
            className="w-1 bg-emerald-800/55 rounded-full"
            style={{ height: `${h * 3}px` }}
          />
        ))}
      </div>
    ),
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
    icon: <DatabaseZap className="w-6 h-6 text-teal-800" />,
    dataVisual: (
      <div className="flex items-center gap-1.5 opacity-75">
        <div className="w-2.5 h-2.5 rounded-full border border-emerald-800" />
        <span className="text-[8px] font-['JetBrains_Mono'] text-emerald-900 font-semibold">
          ANALYTICS
        </span>
      </div>
    ),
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
    icon: <Zap className="w-6 h-6 text-emerald-800" />,
    dataVisual: (
      <div className="flex items-center gap-1 opacity-75">
        {[1, 2, 3].map((i) => (
          <div key={i} className="w-2 h-2 bg-emerald-800 rounded-full" />
        ))}
      </div>
    ),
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
    icon: <Brain className="w-6 h-6 text-teal-800" />,
    dataVisual: (
      <div className="flex flex-col gap-1.5 opacity-75 w-14">
        <div className="w-3/4 h-1 bg-emerald-800/60 rounded-full self-start" />
        <div className="w-full h-1 bg-[#141413]/25 rounded-full self-end" />
        <div className="w-5/6 h-1 bg-emerald-800/40 rounded-full self-start" />
      </div>
    ),
    accent: "text-teal-800",
    github: "https://github.com/moazzamlaptop0-beep/psychology-chatbot",
    live: "https://psychology-chatbot1.streamlit.app/",
  },
];

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-4 py-2 border-b border-[#141413]/10 bg-[#ECE9E1]/85 relative z-30">
    <div className="flex items-center gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/80" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-[#5C5952] font-medium tracking-wider truncate max-w-[68%]">
      {tab}
    </span>
    <span className="w-6" />
  </div>
);

const OrbitCard = ({
  project,
  index,
  total,
  orbitStep,
  radiusXMV,
  isFront,
  isFocused,
  onSelect,
}) => {
  // Continuous angle along the circular orbit (animates smoothly on every frame)
  const angle = useTransform(
    orbitStep,
    (step) => ((index - step) * 2 * Math.PI) / total
  );

  // Horizontal circular path with natural 3D depth spacing
  const x = useTransform([angle, radiusXMV], ([a, r]) => {
    const depth = (Math.cos(a) + 1) / 2; // 1 = front, 0 = far back
    const perspectiveSpread = 0.7 + depth * 0.3;
    return Math.sin(a) * r * perspectiveSpread;
  });

  // Vertical arc: front sits lower, left/right sit slightly higher, back sits highest
  const y = useTransform(angle, (a) => {
    const depth = (Math.cos(a) + 1) / 2;
    return 44 - (1 - depth) * 145;
  });

  // Smooth depth scaling: front is 1.0, immediate left/right ~0.88, back ~0.58
  const scale = useTransform(angle, (a) => {
    const depth = (Math.cos(a) + 1) / 2;
    return 0.58 + Math.pow(depth, 0.85) * 0.42;
  });

  // Front & immediate left/right stay crisp and clearly visible; back softly fades
  const opacity = useTransform(angle, (a) => {
    const depth = (Math.cos(a) + 1) / 2;
    return 0.32 + Math.pow(depth, 0.65) * 0.68;
  });

  // Proper front-to-back stacking during rotation
  const zIndex = useTransform(angle, (a) => {
    const depth = (Math.cos(a) + 1) / 2;
    return Math.round(depth * 100);
  });

  return (
    <motion.div
      id={project.id}
      onClick={() => {
        if (!isFront) onSelect(index);
      }}
      style={{ x, y, scale, opacity, zIndex }}
      className={`absolute w-[285px] sm:w-[325px] lg:w-[355px] rounded-[1.85rem] border bg-[#F4F2EC] overflow-hidden group transition-colors duration-300 ${
        isFocused || isFront
          ? "border-emerald-800/65 shadow-[0_26px_55px_rgba(20,20,19,0.18)]"
          : "border-[#141413]/15 shadow-[0_14px_30px_rgba(20,20,19,0.09)] cursor-pointer hover:border-emerald-800/45"
      } ${isFocused ? "ring-2 ring-emerald-800/40" : ""}`}
    >
      <WindowChrome tab={`~/projects/${slugify(project.title)}`} />

      <div
        className={`relative h-28 overflow-hidden bg-[#ECE9E1]/70 bg-gradient-to-br ${project.bgGradient}`}
      >
        <div className="absolute inset-x-4 top-3.5 flex justify-between items-start z-20">
          <div className="p-2.5 bg-[#FAF8F3]/95 backdrop-blur-xl rounded-2xl border border-[#141413]/12 shadow-sm">
            {project.icon}
          </div>

          <div className="flex flex-col items-end gap-1.5">
            <span className="flex items-center gap-1.5 text-[9px] font-['JetBrains_Mono'] font-semibold text-[#262522] bg-[#FAF8F3]/95 px-2.5 py-1 rounded-full border border-[#141413]/12 tracking-widest uppercase">
              <GitBranch className="w-3 h-3 text-emerald-800" />
              {slugify(project.status)}
            </span>
            {project.dataVisual}
          </div>
        </div>
      </div>

      <div className="p-5 pt-3.5 relative z-30 flex flex-col justify-between">
        <div>
          <div className="mb-2">
            <h3 className="text-lg sm:text-xl font-black text-[#141413] mb-0.5 tracking-tight group-hover:text-emerald-800 transition-colors duration-300 font-['Space_Grotesk']">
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

          <p className="text-[#4A4843] text-xs leading-relaxed mb-3 line-clamp-3">
            {project.desc}
          </p>
        </div>

        <div>
          <div className="flex flex-wrap gap-1.5 mb-3 pt-2.5 border-t border-[#141413]/10">
            {project.tech.map((t, i) => (
              <span
                key={i}
                className="px-2.5 py-0.5 bg-[#FAF8F3] border border-[#141413]/12 rounded-full text-[9px] font-['JetBrains_Mono'] font-medium text-[#262522]"
              >
                {t}
              </span>
            ))}
          </div>

          <div
            className={`flex gap-2 ${
              isFront ? "pointer-events-auto" : "pointer-events-none"
            }`}
          >
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 bg-[#FAF8F3] border border-[#141413]/15 rounded-xl text-[#141413] text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-[#141413] hover:text-white transition-all flex items-center justify-center gap-1.5"
            >
              <span className="text-emerald-800 group-hover:text-emerald-300">
                $
              </span>{" "}
              git clone <ExternalLink size={11} />
            </a>

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 bg-emerald-800/12 border border-emerald-800/35 rounded-xl text-emerald-900 text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest hover:bg-emerald-800 hover:text-white transition-all flex items-center justify-center gap-1.5"
              >
                <span>open live</span> <ArrowRight size={11} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const total = projectHub.length;
  const [activeStep, setActiveStep] = useState(0);
  const [focusedId, setFocusedId] = useState(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = Right-to-Left, -1 = Left-to-Right

  const stageRef = useRef(null);
  const dragStartX = useRef(null);

  // Smooth orbital motion values
  const orbitStep = useMotionValue(0);
  const radiusXMV = useMotionValue(440);

  const activeIndex = ((activeStep % total) + total) % total;

  // Animate along the actual curved circular orbit whenever activeStep changes
  useEffect(() => {
    const controls = animate(orbitStep, activeStep, {
      type: "spring",
      stiffness: 68,
      damping: 18,
      mass: 1,
    });
    return () => controls.stop();
  }, [activeStep, orbitStep]);

  // Dynamically size the orbit radius so left & right cards sit clearly separated without clipping
  useEffect(() => {
    const updateRadius = () => {
      const stageWidth = stageRef.current?.offsetWidth || window.innerWidth;
      const cardW = stageWidth < 640 ? 285 : stageWidth < 1024 ? 325 : 355;
      const maxEdge = stageWidth / 2 - 16;
      const maxSideCenter = maxEdge - (cardW * 0.88) / 2;
      const idealRadius = maxSideCenter / 0.8;
      const clamped = Math.max(175, Math.min(485, idealRadius));
      radiusXMV.set(clamped);
    };

    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, [radiusXMV]);

  const rotateNext = () => {
    setDirection(1);
    setActiveStep((prev) => prev + 1);
  };

  const rotatePrev = () => {
    setDirection(-1);
    setActiveStep((prev) => prev - 1);
  };

  const rotateToIndex = (targetIdx) => {
    setActiveStep((prev) => {
      const currentIdx = ((prev % total) + total) % total;
      let diff = targetIdx - currentIdx;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
      if (diff !== 0) setDirection(diff > 0 ? 1 : -1);
      return prev + diff;
    });
  };

  // Auto-rotate one by one around the circle
  useEffect(() => {
    if (!isAutoPlay || isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => prev + direction);
    }, 3000);
    return () => clearInterval(interval);
  }, [isAutoPlay, isPaused, direction]);

  // Listen to focus events & URL hash -> rotate that project smoothly to front
  useEffect(() => {
    let timer;
    const triggerFocus = (id) => {
      if (!id) return;
      const foundIdx = projectHub.findIndex((p) => p.id === id);
      if (foundIdx !== -1) {
        rotateToIndex(foundIdx);
      }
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

  // Mouse / Touch drag to spin Left-to-Right or Right-to-Left
  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff < 0) {
        rotateNext();
      } else {
        rotatePrev();
      }
    }
  };

  return (
    <section
      id="projects"
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="pt-0 pb-12 px-4 sm:px-6 max-w-7xl mx-auto relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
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
        <div className="mb-4 max-w-6xl mx-auto p-5 md:p-6 border border-[#141413]/12 rounded-[2.25rem] bg-[#F4F2EC]/95 relative overflow-hidden shadow-[0_12px_34px_rgba(20,20,19,0.05)]">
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

        {/* True Circular Orbit Stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative w-full h-[540px] sm:h-[570px] flex items-center justify-center select-none cursor-grab active:cursor-grabbing"
        >
          {/* Subtle Circular Orbit Track Guide */}
          <div
            aria-hidden="true"
            className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[88%] max-w-[980px] h-[230px] rounded-full border border-dashed border-emerald-800/20 bg-gradient-to-b from-emerald-800/[0.03] to-transparent pointer-events-none"
          />

          {/* Orbiting Straight Project Cards */}
          {projectHub.map((project, index) => (
            <OrbitCard
              key={project.id || index}
              project={project}
              index={index}
              total={total}
              orbitStep={orbitStep}
              radiusXMV={radiusXMV}
              isFront={index === activeIndex}
              isFocused={focusedId === project.id}
              onSelect={rotateToIndex}
            />
          ))}
        </div>

        {/* Clean Bottom Orbit Controls */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={rotatePrev}
            aria-label="Rotate Left to Right"
            className="p-2.5 rounded-full bg-[#FAF8F3] border border-[#141413]/15 text-[#141413] shadow-xs hover:bg-emerald-800 hover:text-white hover:border-emerald-800 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsAutoPlay((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FAF8F3] border border-[#141413]/15 text-[10px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest text-[#141413] hover:border-emerald-800 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            {isAutoPlay ? (
              <>
                <Pause className="w-3 h-3 text-emerald-800" />
                <span>Pause Orbit</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 text-emerald-800" />
                <span>Auto Rotate</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2 px-2">
            {projectHub.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => rotateToIndex(idx)}
                aria-label={`Show ${p.title}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-8 bg-emerald-800"
                    : "w-2.5 bg-[#141413]/20 hover:bg-emerald-800/50"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={rotateNext}
            aria-label="Rotate Right to Left"
            className="p-2.5 rounded-full bg-[#FAF8F3] border border-[#141413]/15 text-[#141413] shadow-xs hover:bg-emerald-800 hover:text-white hover:border-emerald-800 transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <span className="text-[11px] font-['JetBrains_Mono'] font-semibold text-[#5C5952] ml-1">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
};

export default Projects;