"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ABOUT_ME } from "@/data";
import img from "../assets/image/navya.jpeg";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg1 = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const yBg2 = useTransform(scrollYProgress, [0, 1], [-150, 150]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 45]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section id="about" ref={containerRef} className="py-16 relative overflow-hidden">
      {/* Abstract Parallax Background */}
      <motion.div style={{ y: yBg1 }} className="absolute top-10 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />
      <motion.div style={{ y: yBg2 }} className="absolute bottom-10 -right-32 w-96 h-96 bg-cyan-600/20 rounded-full blur-[100px] pointer-events-none" />
      
      {/* 3D floating wireframe element simulation */}
      <motion.div 
        style={{ y: yBg1, rotate, scale }} 
        className="absolute top-1/4 right-[10%] w-32 h-32 border border-indigo-500/20 rounded-lg pointer-events-none hidden lg:block z-0"
      />
      <motion.div 
        style={{ y: yBg2, rotate: useTransform(scrollYProgress, [0, 1], [45, 0]) }} 
        className="absolute bottom-1/4 left-[10%] w-24 h-24 border-2 border-cyan-500/20 rounded-full pointer-events-none hidden lg:block z-0"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, type: "spring" }}
          className="max-w-3xl mx-auto text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
            Decoding <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">My Journey</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full mb-8" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: -30 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring" }}
            style={{ perspective: 1000 }}
            className="relative"
          >
            <div 
              className="relative aspect-square rounded-3xl overflow-hidden glass border border-white/10 shadow-[0_0_40px_rgba(79,70,229,0.15)]"
            >
              <img 
                src={img.src} 
                alt="Navya Vangari" 
                className="absolute inset-0 w-full h-full object-cover z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 pointer-events-none" />
              {/* Overlay noise for texture */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay z-20 pointer-events-none" />
              
              {/* Futuristic Corner Accents */}
              <div className="absolute top-6 left-6 w-16 h-16 border-t-4 border-l-4 border-indigo-400/50 rounded-tl-xl" />
              <div className="absolute bottom-6 right-6 w-16 h-16 border-b-4 border-r-4 border-cyan-400/50 rounded-br-xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
              Professional Summary
            </div>
            <p className="text-slate-300 leading-relaxed text-base font-light text-justify">
              {ABOUT_ME.summary}
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-colors relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-indigo-200 font-bold text-3xl mb-2 relative z-10">{ABOUT_ME.experience}</h4>
                <p className="text-xs text-slate-400 font-medium relative z-10 uppercase tracking-wide">Experience</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-cyan-500/30 transition-colors relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-200 font-bold text-3xl mb-2 relative z-10">20+</h4>
                <p className="text-xs text-slate-400 font-medium relative z-10 uppercase tracking-wide">Projects Delivered</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
