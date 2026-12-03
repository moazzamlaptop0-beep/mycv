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
  <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/60 bg-white/35 backdrop-blur-sm relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-600/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-700/85" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-[#4A4843] font-semibold tracking-[0.18em]">
      {tab}
    </span>
    <a
      href={GITHUB_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-1 font-['JetBrains_Mono'] font-bold text-[10px] text-emerald-900 hover:text-[#D94322] transition-colors"
    >
      <span>PROFILE</span>
      <ArrowUpRight className="w-3 h-3 text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
    </a>
  </div>
);

const GithubStats = () => {
  const explicitTheme = {
    light: ["#DFDBD0", "#A7F3D0", "#34D399", "#059669", "#064E3B"],
    dark: ["#DFDBD0", "#A7F3D0", "#34D399", "#059669", "#064E3B"],
  };

  return (
    <section
      id="github-activity"
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full pt-6 pb-14 px-4 sm:px-6 relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[2.25rem] bg-[#FAF8F3]/45 border border-white/70 backdrop-blur-md relative overflow-hidden shadow-[0_18px_46px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]"
        >
          {/* Specular Glass Highlight */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-emerald-900/[0.04] pointer-events-none z-0"
          />

          {/* Subtle Warm Dot Grid Texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-55"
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

          {/* Ambient Charcoal & Emerald Glow */}
          <motion.div
            aria-hidden="true"
            className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-emerald-700/[0.11] blur-[110px] pointer-events-none"
            animate={{ x: [0, 20, 0], y: [0, 12, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -bottom-24 right-6 w-80 h-72 rounded-full bg-emerald-900/[0.08] blur-[120px] pointer-events-none"
            animate={{ x: [0, -24, 0], y: [0, -14, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />

          <WindowChrome tab="~/github/activity.log" />

          <div className="p-7 sm:p-10 md:p-12 relative z-10">
            {/* Header Row */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/65 backdrop-blur-sm border border-white/80 text-emerald-950 font-['JetBrains_Mono'] font-bold text-[10px] tracking-[0.26em] uppercase shadow-2xs">
                  <Terminal className="w-3.5 h-3.5 text-[#FF5A36]" />
                  <span>System Integrity: Active</span>
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#141413] tracking-tighter leading-[0.98] font-['Space_Grotesk']">
                  Commit{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 italic font-serif pr-1">
                    Consistency.
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-[#3F3D39] max-w-xl font-['JetBrains_Mono'] font-medium">
                  Daily engineering cadence across full-stack web apps, AI
                  tooling, and UI experimentation.
                </p>
              </div>

              {/* Frosted Live Feed Pill */}
              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3.5 px-5 py-3 bg-white/60 hover:bg-white/85 backdrop-blur-sm border border-white/80 hover:border-[#FF5A36]/50 rounded-2xl transition-all shadow-2xs"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#FF5A36]" />
                </span>
                <div className="text-left">
                  <div className="flex items-center gap-1.5">
                    <Activity className="w-3 h-3 text-emerald-800" />
                    <p className="text-[9px] font-['JetBrains_Mono'] font-semibold text-[#5C5952] uppercase tracking-[0.2em]">
                      Live Feed
                    </p>
                  </div>
                  <p className="text-xs font-bold text-[#141413] group-hover:text-emerald-900 transition-colors font-['JetBrains_Mono'] mt-0.5">
                    @{GITHUB_USERNAME}
                  </p>
                </div>
              </a>
            </div>

            {/* Contribution Calendar Frame */}
            <div className="relative group">
              <div
                aria-hidden="true"
                className="absolute -inset-2 rounded-[2.2rem] bg-gradient-to-r from-emerald-800/12 via-white/30 to-emerald-900/12 blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none"
              />

              <div className="relative overflow-x-auto p-6 sm:p-8 bg-white/55 backdrop-blur-sm rounded-[1.75rem] border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] text-[#141413]">
                <div className="flex items-center justify-between mb-5 text-[10px] font-['JetBrains_Mono'] text-[#4A4843] uppercase tracking-widest">
                  <span className="inline-flex items-center gap-1.5 text-emerald-950 font-bold">
                    <Sparkles className="w-3 h-3 text-[#FF5A36]" />
                    Contribution Matrix
                  </span>
                  <span className="font-semibold text-[#5C5952]">
                    Less → More
                  </span>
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
                      <div className="py-10 text-emerald-900 font-['JetBrains_Mono'] font-semibold text-xs tracking-wider animate-pulse">
                        Synchronizing with GitHub...
                      </div>
                    }
                  />
                </div>
              </div>
            </div>

            {/* Footer Note */}
            <div className="mt-6 flex items-center justify-center gap-2 text-[#4A4843] font-['JetBrains_Mono'] font-medium text-[10px] uppercase tracking-[0.24em] text-center">
              <GitBranch size={12} className="text-[#FF5A36] shrink-0" />
              <span>
                Real-time development activity synchronized via GitHub API
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubStats;