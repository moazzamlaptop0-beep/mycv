import React, { useState, useEffect } from "react";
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
  const [activeHref, setActiveHref] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveHref("#home");
        return;
      }

      const offset = 140;
      for (let i = NAV_ITEMS.length - 1; i >= 1; i--) {
        const id = NAV_ITEMS[i].href.replace(/^#/, "");
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveHref(NAV_ITEMS[i].href);
          return;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDownload = () => {
    console.log("Downloading Moazzam's Resume...");
  };

  const handleNavClick = (e, href) => {
    setMobileOpen(false);
    setActiveHref(href);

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
      style={{ color: "#141413" }}
      className="fixed top-0 w-full z-50 px-6 py-3.5 backdrop-blur-md bg-[#FAF8F3]/42 border-b border-white/65 text-[#141413] shadow-[0_8px_30px_rgba(6,24,18,0.06),inset_0_1px_0_rgba(255,255,255,0.75)]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Top Charcoal, Emerald & Coral Accent Strip */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2px] pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, #141413 0%, #064E3B 42%, #047857 72%, #FF5A36 100%)",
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
          <span className="text-[#FF5A36]">.</span>
        </a>

        {/* Desktop Glass Pill Links */}
        <div className="hidden md:flex items-center gap-2 px-2 py-1 rounded-full bg-white/40 backdrop-blur-sm border border-white/70 text-[11px] font-['JetBrains_Mono'] font-semibold uppercase tracking-widest text-[#141413]/80 shadow-2xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-3.5 py-1.5 rounded-full transition-colors ${
                  isActive
                    ? "text-emerald-950 font-bold"
                    : "hover:text-emerald-900"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-white/80 border border-white shadow-2xs"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]" />
                  )}
                  {item.label}
                </span>
              </a>
            );
          })}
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
                "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
            }}
            className="hidden md:flex items-center gap-2 px-4 py-2.5 text-[#FAF8F3] border border-emerald-500/35 font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider rounded-xl hover:brightness-110 hover:scale-[1.03] transition-all duration-300 shadow-[0_8px_22px_rgba(6,78,59,0.26)] cursor-pointer"
          >
            <Download size={13} className="text-[#FF5A36]" />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-white/75 bg-white/55 backdrop-blur-sm text-[#141413] hover:border-emerald-800/40 hover:text-emerald-900 transition-colors shadow-2xs"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Glass Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-t border-white/60 mt-3 pt-3.5 pb-2"
          >
            <div className="flex flex-col gap-2 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-widest text-[#141413]/85">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`py-2.5 px-3.5 rounded-xl backdrop-blur-sm border transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-white/80 border-emerald-800/35 text-emerald-950 font-bold"
                        : "bg-white/45 border-white/70 hover:border-emerald-800/35 hover:bg-white/75 hover:text-emerald-900"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A36]" />
                    )}
                  </a>
                );
              })}

              <a
                href="/Profile.pdf"
                target="_blank"
                rel="noreferrer"
                download="Moazzam_Resume.pdf"
                onClick={handleDownload}
                style={{
                  background:
                    "linear-gradient(130deg, #141413 15%, #064E3B 62%, #047857 100%)",
                }}
                className="mt-1.5 inline-flex items-center justify-center gap-2 px-4 py-3 text-[#FAF8F3] border border-emerald-500/35 text-[11px] font-bold uppercase tracking-wider rounded-xl hover:brightness-110 transition-all shadow-[0_8px_20px_rgba(6,78,59,0.24)]"
              >
                <Download size={14} className="text-[#FF5A36]" />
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