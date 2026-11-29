import React from "react";
import { GitHubCalendar } from "react-github-calendar";
import { motion } from "framer-motion";
import {
  GitBranch,
  Activity,
  Terminal,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const GITHUB_USERNAME = "moazzamlaptop0-beep";
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/[0.07] bg-black/55 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-zinc-400 tracking-[0.18em]">
      {tab}
    </span>
    <a
      href={GITHUB_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-['JetBrains_Mono'] text-[10px] text-emerald-400/80 hover:text-emerald-300 transition-colors"
    >
      <span>PROFILE</span>
      <ArrowUpRight className="w-3 h-3" />
    </a>
  </div>
);

const GithubStats = () => {
  const explicitTheme = {
    light: ["#09090b", "#064e3b", "#047857", "#10b981", "#34d399"],
    dark: ["#09090b", "#064e3b", "#047857", "#10b981", "#34d399"],
  };

  return (
    <section
      id="github-activity"
      className="pt-6 pb-10 px-6 max-w-6xl mx-auto relative z-10 bg-[#030303] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.985 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[2.5rem] bg-zinc-950/65 border border-white/[0.09] backdrop-blur-2xl relative overflow-hidden shadow-2xl"
      >
        {/* Subtle Dot Grid Texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 35%, #000 25%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 35%, #000 25%, transparent 85%)",
          }}
        />

        {/* Ambient Gradient Orbs */}
        <motion.div
          aria-hidden="true"
          className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-emerald-500/10 blur-[110px] pointer-events-none"
          animate={{ x: [0, 20, 0], y: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-24 right-6 w-80 h-72 rounded-full bg-cyan-400/[0.08] blur-[120px] pointer-events-none"
          animate={{ x: [0, -24, 0], y: [0, -14, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        <WindowChrome tab="~/github/activity.log" />

        <div className="p-8 sm:p-10 md:p-14 relative z-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-emerald-500/[0.08] border border-emerald-400/20 text-emerald-400 font-['JetBrains_Mono'] text-[10px] tracking-[0.28em] uppercase">
                <Terminal className="w-3.5 h-3.5" />
                <span>System Integrity: Active</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.98] font-['Space_Grotesk']">
                Commit{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                  Consistency.
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-zinc-400 max-w-xl font-['JetBrains_Mono']">
                Daily engineering cadence across full-stack web apps, AI tooling,
                and UI experimentation.
              </p>
            </div>

            {/* Live Feed Pill */}
            <div className="flex items-center gap-3.5 px-5 py-3 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.09] rounded-2xl transition-colors">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-emerald-400" />
                  <p className="text-[9px] font-['JetBrains_Mono'] text-zinc-400 uppercase tracking-[0.2em]">
                    Live Feed
                  </p>
                </div>
                <p className="text-xs font-bold text-zinc-100 font-['JetBrains_Mono'] mt-0.5">
                  @{GITHUB_USERNAME}
                </p>
              </div>
            </div>
          </div>

          {/* Contribution Calendar Frame */}
          <div className="relative group">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-r from-emerald-500/15 via-teal-400/10 to-cyan-400/15 blur-xl opacity-40 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none"
            />

            <div className="relative overflow-x-auto p-6 sm:p-8 bg-black/55 rounded-[1.75rem] border border-white/[0.07] shadow-inner">
              <div className="flex items-center justify-between mb-5 text-[10px] font-['JetBrains_Mono'] text-zinc-500 uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5 text-emerald-400/80">
                  <Sparkles className="w-3 h-3" />
                  Contribution Matrix
                </span>
                <span>Less → More</span>
              </div>

              <div className="min-w-[780px] flex justify-center">
                <GitHubCalendar
                  username={GITHUB_USERNAME}
                  blockSize={13}
                  blockMargin={5}
                  theme={explicitTheme}
                  fontSize={13}
                  colorScheme="dark"
                  loadingFallback={
                    <div className="py-10 text-emerald-400 font-['JetBrains_Mono'] text-xs tracking-wider animate-pulse">
                      Synchronizing with GitHub...
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-7 flex items-center justify-center gap-2 text-zinc-500 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.24em] text-center">
            <GitBranch size={12} className="text-emerald-400 shrink-0" />
            <span>Real-time development activity synchronized via GitHub API</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default GithubStats;