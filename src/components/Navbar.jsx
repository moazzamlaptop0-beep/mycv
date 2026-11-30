import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDownload = () => {
    console.log("Downloading Moazzam's Resume...");
  };

  const handleNavClick = (e, href) => {
    setMobileOpen(false);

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
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      style={{ backgroundColor: "rgba(231, 228, 221, 0.88)", color: "#141413" }}
      className="fixed top-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-[#E7E4DD]/88 border-b border-emerald-900/20 text-[#141413] shadow-[0_6px_24px_rgba(6,24,18,0.06)]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Top Charcoal & Emerald Accent Strip */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, #07120E 0%, #064E3B 45%, #047857 78%, #07120E 100%)",
        }}
      />

      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="text-2xl font-black tracking-tighter cursor-pointer hover:opacity-90 transition-opacity font-['Space_Grotesk'] inline-flex items-center gap-0.5"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#141413] via-emerald-900 to-emerald-700">
            DV
          </span>
          <span className="text-emerald-700">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-9 text-[11px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest text-[#141413]/75">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="hover:text-emerald-800 transition-colors relative group py-1"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2.5px] bg-gradient-to-r from-[#141413] to-emerald-700 rounded-full transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="/Profile.pdf"
            target="_blank"
            rel="noreferrer"
            download="Moazzam_Resume.pdf"
            onClick={handleDownload}
            style={{
              background:
                "linear-gradient(115deg, #07120E 0%, #064E3B 55%, #047857 100%)",
            }}
            className="hidden md:flex items-center gap-2 px-4 py-2.5 text-[#E7E4DD] border border-emerald-500/30 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider rounded-xl hover:brightness-110 hover:scale-[1.03] transition-all duration-300 shadow-[0_6px_20px_rgba(6,78,59,0.28)] cursor-pointer"
          >
            <Download size={13} className="text-emerald-300" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-emerald-900/20 bg-[#DDD8CE] text-[#141413] hover:border-emerald-700/50 hover:text-emerald-800 transition-colors"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-emerald-900/15 mt-3 pt-4 pb-2"
          >
            <div className="flex flex-col gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest text-[#141413]/85">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-2 px-3 rounded-xl bg-[#DDD8CE]/75 border border-transparent hover:border-emerald-800/35 hover:bg-[#D2CDC2] hover:text-emerald-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="/Profile.pdf"
                target="_blank"
                rel="noreferrer"
                download="Moazzam_Resume.pdf"
                onClick={handleDownload}
                style={{
                  background:
                    "linear-gradient(115deg, #07120E 0%, #064E3B 55%, #047857 100%)",
                }}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-[#E7E4DD] border border-emerald-500/30 text-[11px] font-bold uppercase tracking-wider rounded-xl hover:brightness-110 transition-colors shadow-[0_6px_18px_rgba(6,78,59,0.24)]"
              >
                <Download size={14} className="text-emerald-300" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;