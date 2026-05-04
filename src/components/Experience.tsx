"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EXPERIENCE } from "@/data";
import { Briefcase, Calendar } from "lucide-react";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  
  // For timeline line filling up
  const { scrollYProgress: timelineProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  return (
    <section id="experience" ref={containerRef} className="py-16 relative overflow-hidden bg-black">
      {/* Background Parallax */}
      <motion.div 
        style={{ y: yBg }} 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-[40rem] h-[40rem] bg-indigo-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[120px]" />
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
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="max-w-5xl mx-auto relative">
          {/* Vertical Timeline Background Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[1px] bg-purple-500/20 transform md:-translate-x-1/2" />
          
          {/* Animated Timeline Fill */}
          <motion.div 
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-purple-500 transform md:-translate-x-1/2 origin-top shadow-[0_0_15px_rgba(168,85,247,0.8)]"
            style={{ scaleY: timelineProgress }}
          />

          <div className="space-y-12 md:space-y-24">
            {EXPERIENCE.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-start md:items-start">
                  
                  {/* Timeline Node */}
                  <div className="absolute left-6 md:left-1/2 top-[40px] md:top-[60px] w-8 h-8 transform md:-translate-x-1/2 z-20 flex items-center justify-center -translate-x-[15px] md:-translate-x-1/2">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ type: "spring", delay: 0.2 }}
                      className="w-full h-full rounded-full bg-[#0a0a0f] border-2 border-purple-500/50 flex items-center justify-center"
                    >
                      <div className="w-2.5 h-2.5 bg-purple-500 rounded-full shadow-[0_0_10px_2px_rgba(168,85,247,0.8)]" />
                    </motion.div>
                  </div>

                  {/* Content Container */}
                  <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? "md:pr-16" : "md:order-2 md:pl-16"} pt-1 md:pt-0`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50, y: 20 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                      className="group relative"
                    >
                      <div className={`relative bg-[#050508] md:bg-[#0a0a0f] rounded-[2rem] p-8 md:p-10 z-10 border transition-all duration-500 flex flex-col ${isEven ? "md:items-start md:text-left border-white/5 hover:border-purple-500/30 hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]" : "md:items-start md:text-left border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-purple-500/40"}`}>
                        
                        {/* Header Section */}
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-[10px] md:text-xs font-medium mb-6">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.duration}
                        </div>
                        
                        <h3 className={`text-xl md:text-2xl font-semibold mb-4 ${isEven ? "text-white" : "text-purple-400"}`}>
                          {exp.role}
                        </h3>
                        
                        <div className={`flex flex-wrap items-center gap-3 mb-8 ${isEven ? "md:justify-start" : "md:flex-col md:items-start"}`}>
                          {isEven ? (
                            <>
                              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[10px] font-medium text-gray-300 tracking-wider">
                                {exp.type.toUpperCase()}
                              </span>
                              <span className="text-gray-600 hidden md:inline">•</span>
                              <span className="flex items-center gap-2 text-gray-300 font-medium text-xs md:text-sm">
                                <Briefcase className="w-4 h-4 text-purple-400" />
                                {exp.company}
                              </span>
                            </>
                          ) : (
                            <>
                              <span className="flex items-center gap-2 text-gray-300 font-medium mb-1 text-xs md:text-sm">
                                <Briefcase className="w-4 h-4 text-purple-400" />
                                {exp.company.toUpperCase()}
                              </span>
                              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] sm:text-[10px] font-medium text-gray-300 tracking-wider">
                                {exp.type.toUpperCase()}
                              </span>
                            </>
                          )}
                        </div>
                        
                        {/* Details */}
                        <p className={`text-gray-400 leading-relaxed text-xs md:text-sm text-left`}>
                          {exp.description}
                        </p>

                      </div>
                    </motion.div>
                  </div>

                  {/* Empty Spacer */}
                  <div className={`hidden md:block w-1/2 ${isEven ? "md:order-2" : ""}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
