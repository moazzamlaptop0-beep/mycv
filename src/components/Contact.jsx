import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  ExternalLink,
  Terminal,
  Briefcase,
  Copy,
  Check,
} from "lucide-react";

const EMAIL = "moazzam.developer@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/moazzam-ilyas-butt-27134840a";
const WHATSAPP_URL = "https://wa.me/923258665664";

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
    <span className="w-10" />
  </div>
);

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      });
    }
  };

  return (
    <section
      id="contact"
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="w-full pt-8 pb-16 px-4 sm:px-6 relative z-10 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Ambient Charcoal & Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[360px] rounded-full bg-emerald-700/[0.09] blur-[150px] pointer-events-none -z-10"
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="bg-[#FAF8F3]/45 border border-white/70 rounded-[2.25rem] backdrop-blur-md overflow-hidden relative shadow-[0_18px_46px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)]">
            {/* Top Charcoal, Emerald & Coral Accent Strip */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[2px] pointer-events-none z-30"
              style={{
                background:
                  "linear-gradient(90deg, #141413 0%, #064E3B 42%, #047857 72%, #FF5A36 100%)",
              }}
            />

            {/* Specular Glass Highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-emerald-900/[0.04] pointer-events-none z-0"
            />

            <WindowChrome tab="~/contact/connect.tsx" />

            <div className="p-7 sm:p-9 md:p-12 relative z-10">
              {/* Header */}
              <div className="text-center mb-9 relative z-10">
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/65 backdrop-blur-sm border border-white/80 mb-4 shadow-2xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A36]" />
                  </span>
                  <span className="text-[10px] font-['JetBrains_Mono'] font-bold text-emerald-950 uppercase tracking-[0.24em]">
                    Open to Opportunities &amp; Builds
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#141413] mb-3.5 tracking-tight font-['Space_Grotesk']">
                  Let&apos;s Build Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 italic font-serif pr-1">
                    Verse.
                  </span>
                </h2>

                <p className="text-[#3F3D39] max-w-xl mx-auto text-sm md:text-base font-medium leading-relaxed">
                  Turning practical ideas into clean web apps, backend systems,
                  and AI-powered workflows. Reach out directly for collaborations,
                  internships, or custom builds.
                </p>
              </div>

              {/* Frosted Glass Contact Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {/* Email Card */}
                <div className="group flex flex-col justify-between p-5 bg-white/55 hover:bg-white/85 backdrop-blur-sm border border-white/80 hover:border-[#FF5A36]/50 rounded-2xl hover:-translate-y-0.5 transition-all duration-300 shadow-2xs">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <a
                      href={`mailto:${EMAIL}`}
                      style={{
                        background:
                          "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                      }}
                      className="p-3 border border-emerald-500/35 rounded-xl text-[#FAF8F3] shadow-[0_6px_16px_rgba(6,78,59,0.22)] group-hover:scale-105 transition-transform"
                    >
                      <Mail className="w-5 h-5 text-[#FF5A36]" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/75 border border-white/90 font-['JetBrains_Mono'] text-[10px] font-semibold text-[#3F3D39] hover:text-emerald-950 hover:border-[#FF5A36]/50 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-800" />
                          <span className="text-emerald-900 font-bold">
                            Copied
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3 text-[#FF5A36]" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a href={`mailto:${EMAIL}`} className="block text-left">
                    <p className="text-[10px] text-[#5C5952] font-semibold uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      Direct Email
                    </p>
                    <p className="text-[#141413] text-xs sm:text-sm font-bold break-all group-hover:text-emerald-900 transition-colors">
                      {EMAIL}
                    </p>
                  </a>
                </div>

                {/* WhatsApp / Phone Card */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 bg-white/55 hover:bg-white/85 backdrop-blur-sm border border-white/80 hover:border-[#FF5A36]/50 rounded-2xl hover:-translate-y-0.5 transition-all duration-300 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      style={{
                        background:
                          "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                      }}
                      className="p-3 border border-emerald-500/35 rounded-xl text-[#FAF8F3] shadow-[0_6px_16px_rgba(6,78,59,0.22)] group-hover:scale-105 transition-transform"
                    >
                      <Phone className="w-5 h-5 text-emerald-300" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#5C5952] group-hover:text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div className="text-left">
                    <p className="text-[10px] text-[#5C5952] font-semibold uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      WhatsApp / Call
                    </p>
                    <p className="text-[#141413] text-sm font-bold group-hover:text-emerald-900 transition-colors">
                      +92 325 8665664
                    </p>
                  </div>
                </a>

                {/* LinkedIn Card */}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 bg-white/55 hover:bg-white/85 backdrop-blur-sm border border-white/80 hover:border-[#FF5A36]/50 rounded-2xl hover:-translate-y-0.5 transition-all duration-300 shadow-2xs"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      style={{
                        background:
                          "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                      }}
                      className="p-3 border border-emerald-500/35 rounded-xl text-[#FAF8F3] shadow-[0_6px_16px_rgba(6,78,59,0.22)] group-hover:scale-105 transition-transform"
                    >
                      <Briefcase className="w-5 h-5 text-emerald-300" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-[#5C5952] group-hover:text-[#FF5A36] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>

                  <div className="text-left">
                    <p className="text-[10px] text-[#5C5952] font-semibold uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      LinkedIn Profile
                    </p>
                    <p className="text-[#141413] text-sm font-bold truncate group-hover:text-emerald-900 transition-colors">
                      Moazzam Ilyas Butt
                    </p>
                  </div>
                </a>
              </div>

              {/* Footer Metrics Strip */}
              <div className="relative z-10 mt-8 flex items-center justify-center gap-8 border-t border-white/60 pt-6">
                <div className="flex flex-col items-center">
                  <span className="text-[#141413] font-black text-lg font-['Space_Grotesk']">
                    24/7
                  </span>
                  <span className="text-[9px] text-[#4A4843] font-semibold uppercase font-['JetBrains_Mono'] tracking-widest">
                    Response
                  </span>
                </div>
                <div className="w-[1px] h-8 bg-white/75" />
                <div className="flex flex-col items-center">
                  <span className="text-emerald-900 font-black text-lg font-['Space_Grotesk']">
                    FAST
                  </span>
                  <span className="text-[9px] text-[#4A4843] font-semibold uppercase font-['JetBrains_Mono'] tracking-widest">
                    Execution
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-2">
            <p className="text-[10px] text-[#4A4843] font-semibold uppercase tracking-[0.42em] font-['JetBrains_Mono'] flex items-center gap-2">
              <Terminal size={12} className="text-[#FF5A36]" />
              <span>Code. Create. Connect.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;