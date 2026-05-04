"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SKILLS } from "@/data";

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring" as const, stiffness: 100, damping: 20 } 
    },
  };

  return (
    <section id="skills" ref={containerRef} className="py-16 relative overflow-hidden">
      {/* Dynamic Background Parallax */}
      <motion.div 
        style={{ y: yBg }} 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
      >
        <div className="absolute top-[30%] left-[20%] w-[30rem] h-[30rem] bg-indigo-600/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[30%] right-[20%] w-[30rem] h-[30rem] bg-cyan-600/20 rounded-full blur-[150px]" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Arsenal</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full mb-8" />
          <p className="text-slate-400 text-lg font-light">
            A comprehensive overview of my technical expertise and the cutting-edge tools I leverage to architect robust solutions.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {SKILLS.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10, rotateX: 5, rotateY: -5, scale: 1.02 }}
              style={{ perspective: 1000 }}
              className="glass p-8 rounded-3xl border border-white/5 hover:border-indigo-500/40 transition-all duration-300 group relative overflow-hidden shadow-[0_0_0_rgba(0,0,0,0)] hover:shadow-[0_20px_40px_-10px_rgba(99,102,241,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-full blur-[20px] transition-transform duration-700 group-hover:scale-150" />
              
              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-indigo-500/50 transition-colors">
                  <span className="text-xl font-bold text-indigo-400">{String(idx + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-xl font-semibold text-slate-100 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-cyan-400 transition-all">
                  {skillGroup.category}
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3 relative z-10">
                {skillGroup.technologies.map((tech: string, i: number) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1, backgroundColor: "rgba(99,102,241,0.2)" }}
                    className="px-4 py-2 text-xs font-medium rounded-xl bg-black/40 border border-white/5 text-slate-300 hover:text-white transition-colors cursor-default backdrop-blur-sm shadow-inner shadow-white/5"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
