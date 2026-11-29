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
      className="fixed top-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-[#030303]/80 border-b border-white/[0.08]"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-500 tracking-tighter cursor-pointer hover:opacity-85 transition-opacity font-['Space_Grotesk']"
        >
          DV.
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-9 text-[11px] font-['JetBrains_Mono'] uppercase tracking-widest text-zinc-400">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="hover:text-emerald-400 transition-colors relative group py-1"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-emerald-400 transition-all duration-300 group-hover:w-full" />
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
            className="hidden md:flex items-center gap-2 px-4 py-2.5 bg-emerald-400 text-[#030303] font-['JetBrains_Mono'] text-[10px] font-bold uppercase tracking-wider rounded-xl hover:bg-emerald-300 hover:scale-[1.03] transition-all duration-300 shadow-lg shadow-emerald-950/30 cursor-pointer"
          >
            <Download size={13} />
            <span>Resume</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:text-emerald-300 hover:border-emerald-400/40 transition-colors"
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
            className="md:hidden overflow-hidden border-t border-white/[0.08] mt-3 pt-4 pb-2"
          >
            <div className="flex flex-col gap-3 font-['JetBrains_Mono'] text-xs uppercase tracking-widest text-zinc-300">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-1.5 px-2 rounded-lg hover:bg-white/[0.04] hover:text-emerald-400 transition-colors"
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
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 bg-emerald-400 text-[#030303] text-[11px] font-bold uppercase tracking-wider rounded-xl hover:bg-emerald-300 transition-colors"
              >
                <Download size={14} />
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