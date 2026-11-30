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
  <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#141413]/10 bg-[#ECE9E1]/90 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-600/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/80" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-[#5C5952] font-medium tracking-[0.18em]">
      {tab}
    </span>
    <a
      href={GITHUB_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-['JetBrains_Mono'] font-semibold text-[10px] text-emerald-800 hover:text-emerald-950 transition-colors"
    >
      <span>PROFILE</span>
      <ArrowUpRight className="w-3 h-3" />
    </a>
  </div>
);

const GithubStats = () => {
  const explicitTheme = {
    light: ["#E4E0D6", "#A7F3D0", "#34D399", "#059669", "#064E3B"],
    dark: ["#E4E0D6", "#A7F3D0", "#34D399", "#059669", "#064E3B"],
  };

  return (
    <section
      id="github-activity"
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="pt-4 pb-10 px-6 max-w-6xl mx-auto relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.99 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-[2.5rem] bg-[#F4F2EC]/95 border border-[#141413]/12 backdrop-blur-2xl relative overflow-hidden shadow-[0_14px_38px_rgba(20,20,19,0.06)]"
      >
        {/* Subtle Warm Dot Grid Texture */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(20, 20, 19, 0.12) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 35%, #000 25%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 35%, #000 25%, transparent 85%)",
          }}
        />

        {/* Ambient Warm Stone & Emerald Glow */}
        <motion.div
          aria-hidden="true"
          className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-emerald-700/[0.08] blur-[110px] pointer-events-none"
          animate={{ x: [0, 20, 0], y: [0, 12, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-24 right-6 w-80 h-72 rounded-full bg-[#D8D3C8]/80 blur-[120px] pointer-events-none"
          animate={{ x: [0, -24, 0], y: [0, -14, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />

        <WindowChrome tab="~/github/activity.log" />

        <div className="p-7 sm:p-10 md:p-12 relative z-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full bg-emerald-800/10 border border-emerald-800/25 text-emerald-900 font-['JetBrains_Mono'] font-semibold text-[10px] tracking-[0.28em] uppercase">
                <Terminal className="w-3.5 h-3.5 text-emerald-800" />
                <span>System Integrity: Active</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#141413] tracking-tighter leading-[0.98] font-['Space_Grotesk']">
                Commit{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-800 to-teal-700 italic font-serif pr-1">
                  Consistency.
                </span>
              </h2>

              <p className="text-xs sm:text-sm text-[#4A4843] max-w-xl font-['JetBrains_Mono']">
                Daily engineering cadence across full-stack web apps, AI tooling,
                and UI experimentation.
              </p>
            </div>

            {/* Live Feed Pill */}
            <div className="flex items-center gap-3.5 px-5 py-3 bg-[#FAF8F3] hover:bg-white border border-[#141413]/12 rounded-2xl transition-colors shadow-xs">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-700 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-700" />
              </span>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <Activity className="w-3 h-3 text-emerald-800" />
                  <p className="text-[9px] font-['JetBrains_Mono'] text-[#6E6B63] uppercase tracking-[0.2em]">
                    Live Feed
                  </p>
                </div>
                <p className="text-xs font-bold text-[#141413] font-['JetBrains_Mono'] mt-0.5">
                  @{GITHUB_USERNAME}
                </p>
              </div>
            </div>
          </div>

          {/* Contribution Calendar Frame */}
          <div className="relative group">
            <div
              aria-hidden="true"
              className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-r from-emerald-800/10 via-[#D8D3C8]/40 to-teal-800/10 blur-xl opacity-50 group-hover:opacity-85 transition-opacity duration-500 pointer-events-none"
            />

            <div className="relative overflow-x-auto p-6 sm:p-8 bg-[#FAF8F3]/95 rounded-[1.75rem] border border-[#141413]/12 shadow-inner text-[#141413]">
              <div className="flex items-center justify-between mb-5 text-[10px] font-['JetBrains_Mono'] text-[#6E6B63] uppercase tracking-widest">
                <span className="inline-flex items-center gap-1.5 text-emerald-800 font-semibold">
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
                  colorScheme="light"
                  loadingFallback={
                    <div className="py-10 text-emerald-800 font-['JetBrains_Mono'] font-semibold text-xs tracking-wider animate-pulse">
                      Synchronizing with GitHub...
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-[#5C5952] font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.24em] text-center">
            <GitBranch size={12} className="text-emerald-800 shrink-0" />
            <span>Real-time development activity synchronized via GitHub API</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default GithubStats;