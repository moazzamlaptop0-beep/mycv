import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, ExternalLink, MessageSquare, Terminal, Zap } from "lucide-react";

const WindowChrome = ({ tab }) => (
  <div className="flex items-center justify-between px-6 py-3.5 border-b border-white/5 bg-black/30 relative z-30">
    <div className="flex items-center gap-2">
      <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
    </div>
    <span className="font-['JetBrains_Mono'] text-[10px] text-slate-500 tracking-wider">{tab}</span>
    <span className="w-10" />
  </div>
);

const Contact = () => {
  return (
    <section className="pt-6 pb-24 px-6 max-w-5xl mx-auto relative z-10 bg-[#030303] overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@500;700;900&display=swap');
      `}</style>

      {/* Entire section slides in as one complete block, right to left */}
      <motion.div
        initial={{ opacity: 0, x: 160 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative p-1 md:p-1 rounded-[3rem] bg-gradient-to-br from-blue-500/20 via-transparent to-emerald-500/20">
          <div className="bg-zinc-950/90 border border-white/5 rounded-[2.9rem] backdrop-blur-3xl overflow-hidden relative">
            <WindowChrome tab="~/contact/connect.tsx" />

            <div className="p-8 md:p-16 relative">
              {/* Background Decorative Elements */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px]" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-emerald-500/10 blur-[100px]" />

              <div className="text-center mb-12 relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-['JetBrains_Mono'] text-emerald-400 uppercase tracking-widest">
                    Available for New Projects
                  </span>
                </div>

                <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter font-['Space_Grotesk']">
                  Let's Build Your{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                    Verse.
                  </span>
                </h2>
                <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                  Transforming complex ideas into fluid digital experiences. Whether it's AI integration or a
                  full-stack deployment, let's connect.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                {/* Email Card */}
                <motion.a
                  href="mailto:moazzam.developer@gmail.com"
                  whileHover={{ scale: 1.02 }}
                  className="group flex items-center gap-5 p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-blue-500/30 transition-all duration-500"
                >
                  <div className="p-4 bg-blue-500/10 rounded-2xl group-hover:bg-blue-500 group-hover:text-black transition-colors">
                    <Mail className="w-6 h-6 text-blue-400 group-hover:text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      Direct Email
                    </p>
                    <p className="text-white text-sm font-bold break-all">moazzam.developer@gmail.com</p>
                  </div>
                </motion.a>

                {/* Phone/WhatsApp Card */}
                <motion.a
                  href="https://wa.me/923258665664"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="group flex items-center gap-5 p-6 bg-white/[0.03] border border-white/5 rounded-3xl hover:border-emerald-500/30 transition-all duration-500"
                >
                  <div className="p-4 bg-emerald-500/10 rounded-2xl group-hover:bg-emerald-500 group-hover:text-black transition-colors">
                    <Phone className="w-6 h-6 text-emerald-400 group-hover:text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-500 uppercase font-['JetBrains_Mono'] tracking-widest mb-1">
                      WhatsApp / Call
                    </p>
                    <p className="text-white text-sm font-bold">+92 325 8665664</p>
                  </div>
                </motion.a>
              </div>

              {/* Primary Action: Fiverr */}
              <motion.a
                href="https://www.fiverr.com/moazzam_dev"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="relative z-10 mt-8 w-full py-5 bg-white text-black font-black uppercase text-xs tracking-[0.2em] rounded-2xl hover:bg-emerald-400 transition-all flex items-center justify-center gap-3"
              >
                <Zap className="w-4 h-4 fill-current" />
                Hire me on Fiverr
                <ExternalLink className="w-4 h-4" />
              </motion.a>

              <div className="relative z-10 mt-12 flex items-center justify-center gap-8 border-t border-white/5 pt-8">
                <div className="flex flex-col items-center">
                  <span className="text-white font-black text-lg font-['Space_Grotesk']">24/7</span>
                  <span className="text-[9px] text-slate-600 uppercase font-['JetBrains_Mono']">Response</span>
                </div>
                <div className="w-[1px] h-8 bg-white/10" />
                <div className="flex flex-col items-center">
                  <span className="text-white font-black text-lg font-['Space_Grotesk']">FAST</span>
                  <span className="text-[9px] text-slate-600 uppercase font-['JetBrains_Mono']">Delivery</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.5em] font-['JetBrains_Mono'] flex items-center gap-2">
            <Terminal size={12} /> Code. Create. Connect.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;