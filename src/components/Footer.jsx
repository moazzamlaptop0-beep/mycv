import React from "react";
import { motion } from "framer-motion";
import * as Lucide from "lucide-react";

const FOOTER_NAV = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const GithubIcon = Lucide.Github || Lucide.Code2;
  const LinkedinIcon = Lucide.Linkedin || Lucide.User;
  const MailIcon = Lucide.Mail || Lucide.Send;
  const ShieldCheckIcon = Lucide.ShieldCheck || Lucide.Check;
  const CpuIcon = Lucide.Cpu || Lucide.Activity;
  const ArrowUpRightIcon = Lucide.ArrowUpRight || Lucide.ArrowUp;

  const handleNavJump = (e, href) => {
    if (href === "#home") {
      e.preventDefault();
      window.history.replaceState(null, "", "#home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (!target) return;

    e.preventDefault();
    window.history.replaceState(null, "", href);

    const headerOffset = 88;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth",
    });
  };

  return (
    <footer
      style={{ backgroundColor: "#E7E4DD", color: "#141413" }}
      className="relative py-14 px-4 sm:px-6 border-t border-white/65 bg-[#E7E4DD] text-[#141413] overflow-hidden"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Ambient Charcoal & Emerald Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[240px] bg-emerald-700/[0.09] blur-[120px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-6xl mx-auto rounded-[2.25rem] border border-white/70 bg-[#FAF8F3]/45 backdrop-blur-md p-7 sm:p-10 shadow-[0_18px_46px_rgba(6,24,18,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] overflow-hidden"
      >
        {/* Top Charcoal, Emerald & Coral Accent Strip */}
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[2px] pointer-events-none"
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

        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-10">
          {/* Brand Block */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-3">
              <div
                style={{
                  background:
                    "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                }}
                className="w-9 h-9 text-[#FAF8F3] border border-emerald-500/35 flex items-center justify-center rounded-xl font-['Space_Grotesk'] font-black text-base shadow-[0_6px_18px_rgba(6,78,59,0.24)]"
              >
                DV<span className="text-[#FF5A36]">.</span>
              </div>
              <h2 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700 font-['Space_Grotesk'] tracking-tight uppercase">
                DEV VERSE
              </h2>
            </div>
            <p className="max-w-xs text-xs sm:text-sm text-[#3F3D39] font-medium leading-relaxed">
              Architecting modern web experiences, intelligent AI tools, and
              clean, responsive interfaces.
            </p>
          </div>

          {/* Navigation & Socials */}
          <div className="grid grid-cols-2 gap-10 sm:gap-14">
            <div className="space-y-3.5">
              <p className="text-[10px] font-['JetBrains_Mono'] font-bold text-emerald-950 uppercase tracking-[0.25em] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]" />
                <span>Navigation</span>
              </p>
              <ul className="space-y-2 text-xs font-['JetBrains_Mono'] text-[#3F3D39]">
                {FOOTER_NAV.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavJump(e, item.href)}
                      className="group inline-flex items-center gap-1.5 hover:text-emerald-900 font-semibold transition-colors py-0.5"
                    >
                      <span className="w-0 group-hover:w-1.5 h-[2px] bg-[#FF5A36] rounded-full transition-all duration-200" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <p className="text-[10px] font-['JetBrains_Mono'] font-bold text-emerald-950 uppercase tracking-[0.25em] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-700" />
                <span>Connect</span>
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/moazzamlaptop0-beep"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/60 backdrop-blur-sm border border-white/80 text-[#141413] hover:text-emerald-900 hover:bg-white/90 hover:border-[#FF5A36]/55 hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <GithubIcon size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/moazzam-ilyas-butt-27134840a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/60 backdrop-blur-sm border border-white/80 text-[#141413] hover:text-emerald-900 hover:bg-white/90 hover:border-[#FF5A36]/55 hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <LinkedinIcon size={17} />
                </a>

                <a
                  href="mailto:moazzam.developer@gmail.com"
                  aria-label="Email"
                  className="p-2.5 rounded-xl bg-white/60 backdrop-blur-sm border border-white/80 text-[#141413] hover:text-emerald-900 hover:bg-white/90 hover:border-[#FF5A36]/55 hover:-translate-y-0.5 transition-all shadow-2xs"
                >
                  <MailIcon size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Frosted Status Bar */}
        <div className="relative z-10 pt-6 border-t border-white/60 flex flex-col md:flex-row justify-between items-center gap-5 font-['JetBrains_Mono']">
          <div className="flex items-center gap-6 text-[10px] text-[#4A4843] font-semibold uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5A36] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5A36]" />
              </span>
              <ShieldCheckIcon size={12} className="text-emerald-800" />
              <span>System: Stable</span>
            </span>
            <span className="flex items-center gap-2">
              <CpuIcon size={12} className="text-emerald-900" />
              <span>Latency: 24ms</span>
            </span>
          </div>

          <p className="text-[10px] text-[#4A4843] font-medium uppercase tracking-widest text-center">
            © {currentYear} DEV VERSE | Built by{" "}
            <span className="text-emerald-950 font-bold">Moazzam Butt</span>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/55 hover:bg-white/85 backdrop-blur-sm border border-white/80 hover:border-[#FF5A36]/50 text-[10px] text-[#141413] hover:text-[#D94322] font-bold uppercase tracking-widest transition-all group cursor-pointer shadow-2xs"
          >
            <span>Back to Top</span>
            <ArrowUpRightIcon
              size={14}
              className="text-[#FF5A36] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;