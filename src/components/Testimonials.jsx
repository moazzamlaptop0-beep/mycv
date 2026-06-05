import React from "react";
import { motion } from "framer-motion";
import { Quote, Briefcase, Workflow, CheckCircle2, Terminal } from "lucide-react";

const Testimonials = () => {
  const experiences = [
    {
      company: "Ascend BPO Services",
      role: "DevOps Intern",
      period: "Internship Period",
      impact: "Developed an automated IVR System with a custom backend demo. Engineered a complex monitoring dashboard using React Flow for real-time visualization.",
      feedback: "Moazzam and his team's implementation of the IVR system and the React Flow dashboard significantly streamlined our backend demonstrations.",
      author: "DevOps Team Lead"
    }
  ];

  return (
    // UPDATED: Changed py-24 to pt-8 pb-24 to securely snap underneath GithubStats
    <section className="pt-8 pb-24 px-6 max-w-7xl mx-auto relative z-10 bg-[#030303]">
      
      {/* Dynamic Background Glows for the whole section */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Section Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-2 text-emerald-400 font-mono text-[10px] mb-4 tracking-[0.4em] uppercase bg-emerald-500/5 border border-emerald-500/10 px-4 py-1.5 rounded-full backdrop-blur-md"
        >
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>Professional Validation // Archive_01</span>
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black text-white tracking-tighter"
        >
          Industry <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500 italic font-serif">Impact.</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        
        {/* 1. Professional Experience Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 p-8 md:p-10 rounded-[2.5rem] bg-zinc-950/40 border border-white/5 backdrop-blur-3xl relative overflow-hidden group shadow-2xl hover:border-emerald-500/20 hover:shadow-emerald-500/5 transition-all duration-500 flex flex-col justify-between"
        >
          {/* Ambient Card Glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/[0.02] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="absolute -top-10 -right-10 opacity-[0.02] group-hover:opacity-[0.07] group-hover:scale-110 transition-all duration-700 pointer-events-none">
            <Workflow className="w-64 h-64 text-emerald-400" />
          </div>

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-8">
              <div>
                <h3 className="text-3xl font-black text-white tracking-tight mb-2.5 group-hover:text-emerald-400 transition-colors duration-300">
                  {experiences[0].company}
                </h3>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-400 font-mono text-[9px] uppercase tracking-widest border border-emerald-500/20 shadow-inner">
                    {experiences[0].role}
                  </span>
                  <span className="text-slate-500 font-mono text-[10px] tracking-wider">// {experiences[0].period}</span>
                </div>
              </div>
              <div className="p-3 bg-zinc-900/50 rounded-2xl border border-white/5 text-emerald-500/70 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all duration-300">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-white/5 hover:border-emerald-500/10 hover:bg-zinc-900/40 transition-all duration-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Developed an <span className="text-white font-semibold">Automated IVR System</span> with a custom-engineered backend for internal operations.
                </p>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-white/5 hover:border-blue-500/10 hover:bg-zinc-900/40 transition-all duration-300">
                <CheckCircle2 className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                  Architected a real-time <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-semibold italic">React Flow Dashboard</span> to visualize complex backend metrics.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5 relative z-10">
            {["DevOps Infrastructure", "React Flow", "Backend Architecture", "Workflow Automation"].map((t) => (
              <span key={t} className="px-3 py-1.5 bg-zinc-900/60 rounded-lg text-[9px] font-mono text-slate-400 border border-white/5 uppercase tracking-wider hover:text-white hover:border-white/10 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 2. Premium Refactored Testimonial Quote Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="p-8 md:p-10 rounded-[2.5rem] bg-zinc-950/60 border border-emerald-500/20 backdrop-blur-3xl flex flex-col justify-between text-white relative overflow-hidden group shadow-2xl shadow-emerald-950/10 hover:border-emerald-500/40 transition-all duration-500"
        >
          {/* Radial Core Glow */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none transition-all duration-700 group-hover:bg-emerald-500/15" />
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-zinc-900/50 blur-[50px] rounded-full pointer-events-none" />
          
          {/* Large Decorative Quote Icon */}
          <Quote className="absolute top-6 right-8 w-24 h-24 text-emerald-500/[0.03] group-hover:text-emerald-500/[0.06] group-hover:rotate-12 transition-all duration-700 pointer-events-none" />
          
          <div className="relative z-10">
             <div className="w-12 h-[2px] bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full mb-8 group-hover:w-16 transition-all duration-500" />
             <p className="text-xl md:text-2xl font-medium italic leading-relaxed tracking-tight text-slate-200">
                "{experiences[0].feedback}"
            </p>
          </div>

          <div className="relative z-10 pt-6 mt-8 border-t border-white/5 flex items-center justify-between">
            <div>
              <p className="font-mono text-xs font-bold text-white tracking-[0.2em] uppercase mb-1">
                {experiences[0].author}
              </p>
              <p className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">
                Ascend BPO Services
              </p>
            </div>
            <div className="text-emerald-500/30 group-hover:text-emerald-400/60 transition-colors duration-500">
              <Quote className="w-6 h-6 transform rotate-180" />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Testimonials;