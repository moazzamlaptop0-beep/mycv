import React from "react";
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
    <footer className="relative py-16 px-6 border-t border-white/[0.08] bg-[#030303] text-white overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Background Ambient Glow */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[520px] h-[220px] bg-emerald-500/[0.07] blur-[110px] pointer-events-none"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-14">
          {/* Brand Block */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-emerald-400 text-[#030303] flex items-center justify-center rounded-lg font-['Space_Grotesk'] font-black text-lg">
                DV
              </div>
              <h2 className="text-2xl font-black text-white font-['Space_Grotesk'] tracking-tight uppercase">
                DEV VERSE
              </h2>
            </div>
            <p className="max-w-xs text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Architecting modern web experiences, intelligent AI tools, and
              clean, responsive interfaces.
            </p>
          </div>

          {/* Navigation & Socials */}
          <div className="grid grid-cols-2 gap-10 sm:gap-14">
            <div className="space-y-3.5">
              <p className="text-[10px] font-['JetBrains_Mono'] text-emerald-400 uppercase tracking-[0.25em]">
                Navigation
              </p>
              <ul className="space-y-2 text-xs font-['JetBrains_Mono'] text-zinc-400">
                {FOOTER_NAV.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavJump(e, item.href)}
                      className="hover:text-emerald-400 transition-colors inline-block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3.5">
              <p className="text-[10px] font-['JetBrains_Mono'] text-emerald-400 uppercase tracking-[0.25em]">
                Connect
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/moazzamlaptop0-beep"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/45 transition-all"
                >
                  <GithubIcon size={17} />
                </a>

                <a
                  href="https://www.linkedin.com/in/moazzam-ilyas-butt-27134840a"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/45 transition-all"
                >
                  <LinkedinIcon size={17} />
                </a>

                <a
                  href="mailto:moazzam.developer@gmail.com"
                  aria-label="Email"
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-zinc-400 hover:text-emerald-300 hover:border-emerald-400/45 transition-all"
                >
                  <MailIcon size={17} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col md:flex-row justify-between items-center gap-5 font-['JetBrains_Mono']">
          <div className="flex items-center gap-6 text-[10px] text-zinc-500 uppercase tracking-widest">
            <span className="flex items-center gap-2">
              <ShieldCheckIcon size={12} className="text-emerald-400" />
              <span>System: Stable</span>
            </span>
            <span className="flex items-center gap-2">
              <CpuIcon size={12} className="text-cyan-400" />
              <span>Latency: 24ms</span>
            </span>
          </div>

          <p className="text-[10px] text-zinc-500 uppercase tracking-widest text-center">
            © {currentYear} DEV VERSE | Built by{" "}
            <span className="text-zinc-200 font-semibold">Moazzam Butt</span>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-1.5 text-[10px] text-zinc-400 hover:text-emerald-300 uppercase tracking-widest transition-all group cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUpRightIcon
              size={14}
              className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform"
            />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;