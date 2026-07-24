import { useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Code2 } from "lucide-react";
import TechCarousel from "./TechCarousel";
import Scene3D from "./Scene3D";

const SCRAMBLE_CHARS = "!<>-_\\/[]{}=+*^?#01";

/**
 * Signature moment: headline "decrypts" itself into place, like a terminal
 * resolving a string — on-brand for a dev/AI portfolio, and a stronger hook
 * than a generic fade/slide-up.
 */
const ScrambleText = ({ text, className = "", startDelay = 0, speed = 32 }) => {
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? text : text.replace(/[^ ]/g, " "));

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
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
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

const Typewriter = ({ text, delay = 70 }) => {
  const reduceMotion = useReducedMotion();
  const [currentText, setCurrentText] = useState(reduceMotion ? text : "");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timeout = setTimeout(() => {
      if (currentIndex < text.length) {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }
    }, delay);
    return () => clearTimeout(timeout);
  }, [currentIndex, delay, text, reduceMotion]);

  return (
    <span className="inline-flex items-center">
      {currentText}
      <motion.span
        aria-hidden="true"
        className="ml-[3px] inline-block w-[6px] h-[12px] bg-blue-400"
        animate={reduceMotion ? { opacity: 1 } : { opacity: [1, 1, 0, 0] }}
        transition={{ duration: 0.9, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}
      />
    </span>
  );
};

const Hero = () => {
  const reduceMotion = useReducedMotion();

  // Cursor-reactive spotlight — subtle, desktop-only, skipped entirely
  // when reduced motion is requested.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });
  const spotlightBg = useTransform([springX, springY], ([x, y]) =>
    `radial-gradient(500px circle at ${x}px ${y}px, rgba(96,165,250,0.10), transparent 60%)`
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
      className="min-h-screen flex flex-col justify-between items-center relative px-6 pt-32 pb-0 overflow-hidden bg-[#030303]"
    >
      {/* 1. 3D Background Layer */}
      <Scene3D />

      {/* 2. Ambient floating glow orbs */}
      <motion.div
        className="absolute top-[15%] -left-24 w-[420px] h-[420px] rounded-full bg-blue-600/20 blur-[130px] z-0"
        animate={reduceMotion ? undefined : { x: [0, 50, 0], y: [0, -40, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[10%] -right-24 w-[420px] h-[420px] rounded-full bg-emerald-500/15 blur-[130px] z-0"
        animate={reduceMotion ? undefined : { x: [0, -40, 0], y: [0, 50, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
      />

      {/* 3. Cursor-reactive spotlight */}
      {!reduceMotion && (
        <motion.div
          className="absolute inset-0 z-10 pointer-events-none hidden md:block"
          style={{ background: spotlightBg }}
        />
      )}

      {/* 4. Subtle film grain for texture/depth */}
      <svg className="absolute w-0 h-0">
        <filter id="heroGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.05 0" />
        </filter>
      </svg>
      <div
        className="absolute inset-0 z-10 pointer-events-none mix-blend-screen opacity-[0.06]"
        style={{ filter: "url(#heroGrain)" }}
      />

      {/* 5. Main Hero Content (Centered) */}
      <div className="relative z-20 w-full flex flex-col items-center my-auto">
        <div className="relative max-w-4xl text-center">

          {/* Floating "AI is typing" chat bubble — echoes the 3D bubble
              centerpiece and makes the AI-chatbot positioning literal */}
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: reduceMotion ? 0 : [0, -6, 0],
            }}
            transition={{
              opacity: { delay: 2.2, duration: 0.6 },
              scale: { delay: 2.2, duration: 0.6 },
              y: reduceMotion
                ? { duration: 0 }
                : { delay: 2.8, duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
            className="hidden sm:flex absolute -top-6 md:top-0 right-0 md:right-6 items-center gap-2 pl-3 pr-4 py-2 rounded-2xl rounded-bl-sm bg-zinc-950/70 border border-white/10 backdrop-blur-md shadow-xl shadow-black/40 z-30"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[9px] tracking-widest text-slate-400 uppercase">AI</span>
            <span className="flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-blue-400"
                  animate={
                    reduceMotion
                      ? { opacity: 0.8 }
                      : { y: [0, -4, 0], opacity: [0.4, 1, 0.4] }
                  }
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.15, ease: "easeInOut" }}
                />
              ))}
            </span>
          </motion.div>

          {/* Pill Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-black/80 backdrop-blur-sm text-blue-400 text-[10px] font-mono mb-8 tracking-[0.2em] uppercase shadow-lg shadow-black/50"
          >
            {!reduceMotion && (
              <motion.span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-blue-400/40"
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
              />
            )}
            <Code2 className="w-3 h-3" />
            <Typewriter text="AI-Augmented Web Developer" delay={50} />
          </motion.div>

          {/* Headline Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-none mb-6">
              <ScrambleText text="DEV" startDelay={300} speed={34} />{" "}
              <ScrambleText
                text="VERSE"
                startDelay={600}
                speed={34}
                className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400"
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed italic"
            >
              Building <span className="text-white border-b-2 border-emerald-500/50">Modern Web Apps</span> with AI Efficiency & Clean Design.
            </motion.p>
          </motion.div>

          {/* Visual Divider with traveling shimmer */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 1.6, duration: 1 }}
            className="relative w-24 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent mx-auto mt-12 overflow-hidden"
          >
            {!reduceMotion && (
              <motion.div
                className="absolute inset-y-0 w-8 bg-white/70 blur-[2px]"
                animate={{ x: ["-2rem", "8rem"] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut", delay: 2.6 }}
              />
            )}
          </motion.div>

          {/* Self-aware code-comment caption — states the thesis plainly */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.4, duration: 0.8 }}
            className="mt-6 font-mono text-[10px] tracking-widest text-slate-600 uppercase"
          >
            // hand-written code — deprecated
          </motion.p>
        </div>
      </div>

      {/* 6. TechCarousel Layer (Anchored to the absolute baseline) */}
      <div className="w-full relative z-30 mt-auto mb-2">
        <TechCarousel />
      </div>

      {/* 7. Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#030303] via-[#030303]/40 to-transparent z-10 pointer-events-none" />
    </section>
  );
};

export default Hero;