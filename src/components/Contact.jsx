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
  <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/[0.06] bg-black/50 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-zinc-400 tracking-wider">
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
      className="-mt-8 md:-mt-12 pt-2 pb-16 px-6 max-w-5xl mx-auto relative z-10 bg-[#030303] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[360px] rounded-full bg-emerald-500/[0.06] blur-[150px] pointer-events-none -z-10"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative p-[1px] rounded-[2.5rem] bg-gradient-to-br from-emerald-500/30 via-white/[0.06] to-teal-500/20 shadow-2xl">
          <div className="bg-[#09090b]/95 border border-white/[0.06] rounded-[2.45rem] backdrop-blur-3xl overflow-hidden relative">
            <WindowChrome tab="~/contact/connect.tsx" />

            <div className="p-7 sm:p-8 md:p-12 relative">
              {/* Header */}
              <div className="text-center mb-8 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/[0.07] border border-emerald-400/25 mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-['JetBrains_Mono'] text-emerald-300 uppercase tracking-[0.22em]">
                    Open to Opportunities &amp; Builds
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-3.5 tracking-tight font-['Space_Grotesk']">
                  Let&apos;s Build Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 italic font-serif pr-1">
                    Verse.
                  </span>
                </h2>

                <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                  Turning practical ideas into clean web apps, backend systems,
                  and AI-powered workflows. Reach out directly for collaborations,
                  internships, or custom builds.
                </p>
              </div>

              {/* Contact Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative z-10">
                {/* Email Card */}
                <div className="group flex flex-col justify-between p-5 bg-white/[0.025] border border-white/[0.08] rounded-2xl hover:border-emerald-400/40 transition-all duration-300">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <a
                      href={`mailto:${EMAIL}`}
                      className="p-3 bg-emerald-500/10 border border-emerald-400/20 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#030303] transition-colors"
                    >
                      <Mail className="w-5 h-5 text-emerald-400 group-hover:text-[#030303]" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] font-['JetBrains_Mono'] text-[10px] text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/35 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-300">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a href={`mailto:${EMAIL}`} className="block text-left">
                    <p className="text-[10px] text-zinc-500 uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      Direct Email
                    </p>
                    <p className="text-white text-xs sm:text-sm font-bold break-all group-hover:text-emerald-300 transition-colors">
                      {EMAIL}
                    </p>
                  </a>
                </div>

                {/* WhatsApp / Phone Card */}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 bg-white/[0.025] border border-white/[0.08] rounded-2xl hover:border-emerald-400/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-400/20 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#030303] transition-colors">
                      <Phone className="w-5 h-5 text-emerald-400 group-hover:text-[#030303]" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-emerald-300 transition-colors" />
                  </div>

                  <div className="text-left">
                    <p className="text-[10px] text-zinc-500 uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      WhatsApp / Call
                    </p>
                    <p className="text-white text-sm font-bold group-hover:text-emerald-300 transition-colors">
                      +92 325 8665664
                    </p>
                  </div>
                </a>

                {/* LinkedIn Card */}
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between p-5 bg-white/[0.025] border border-white/[0.08] rounded-2xl hover:border-emerald-400/40 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="p-3 bg-emerald-500/10 border border-emerald-400/20 rounded-xl group-hover:bg-emerald-400 group-hover:text-[#030303] transition-colors">
                      <Briefcase className="w-5 h-5 text-emerald-400 group-hover:text-[#030303]" />
                    </div>
                    <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-emerald-300 transition-colors" />
                  </div>

                  <div className="text-left">
                    <p className="text-[10px] text-zinc-500 uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      LinkedIn Profile
                    </p>
                    <p className="text-white text-sm font-bold truncate group-hover:text-emerald-300 transition-colors">
                      Moazzam Ilyas Butt
                    </p>
                  </div>
                </a>
              </div>

              {/* Footer Metrics Strip */}
              <div className="relative z-10 mt-8 flex items-center justify-center gap-8 border-t border-white/[0.07] pt-6">
                <div className="flex flex-col items-center">
                  <span className="text-white font-black text-lg font-['Space_Grotesk']">
                    24/7
                  </span>
                  <span className="text-[9px] text-zinc-500 uppercase font-['JetBrains_Mono'] tracking-widest">
                    Response
                  </span>
                </div>
                <div className="w-[1px] h-8 bg-white/[0.08]" />
                <div className="flex flex-col items-center">
                  <span className="text-emerald-400 font-black text-lg font-['Space_Grotesk']">
                    FAST
                  </span>
                  <span className="text-[9px] text-zinc-500 uppercase font-['JetBrains_Mono'] tracking-widest">
                    Execution
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2">
          <p className="text-[10px] text-zinc-500 uppercase tracking-[0.45em] font-['JetBrains_Mono'] flex items-center gap-2">
            <Terminal size={12} className="text-emerald-400" />
            <span>Code. Create. Connect.</span>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;