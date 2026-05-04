"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { ABOUT_ME } from "@/data";
import Link from "next/link";
import dynamic from "next/dynamic";

const Canvas3D = dynamic(() => import("./Canvas3D"), { ssr: false });

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D Canvas Background */}
      <Canvas3D />

      {/* Background gradients & Parallax */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 w-full h-full bg-black/40 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-600/30 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[40%] h-[40%] rounded-full bg-cyan-600/20 blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass mb-8 border border-indigo-500/30 shadow-[0_0_20px_rgba(79,70,229,0.2)] backdrop-blur-md"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse" />
          <span className="text-xs font-semibold text-cyan-50 tracking-wider uppercase">Available for new opportunities</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 relative"
        >
          <span className="absolute -inset-4 blur-3xl opacity-20 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-full z-[-1]" />
          Hi, I&apos;m{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400" style={{ backgroundSize: '200% auto' }}>
            {ABOUT_ME.name}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-lg md:text-xl text-slate-300 max-w-2xl mb-12 font-light leading-relaxed"
        >
          {ABOUT_ME.role} crafting <span className="font-semibold text-white">modern</span> and <span className="font-semibold text-white">scalable</span> web & mobile experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col items-center gap-5"
        >
          <div className="flex flex-wrap gap-5 justify-center w-full">
            <Link
              href="#projects"
              className="group relative overflow-hidden flex justify-center items-center gap-2 w-full sm:w-[220px] py-4 rounded-xl bg-indigo-600 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_20px_rgba(79,70,229,0.4)]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="group relative overflow-hidden flex justify-center items-center gap-2 w-full sm:w-[220px] py-4 rounded-xl bg-cyan-600 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              Contact Me
            </Link>
          </div>
          <a
            href="/navya_vangari.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden flex justify-center items-center gap-2 w-full sm:w-[220px] py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold transition-all hover:scale-105 shadow-[0_0_25px_rgba(34,211,238,0.5)] hover:shadow-[0_0_35px_rgba(34,211,238,0.7)] border border-cyan-400/50"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <svg className="w-5 h-5 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            Resume
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20 flex items-center gap-6"
        >
          <Link href={ABOUT_ME.linkedin} target="_blank" className="p-4 rounded-full glass hover:bg-white/10 text-slate-400 hover:text-white transition-all hover:-translate-y-2 border border-white/5 hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </Link>
          <Link href={`mailto:${ABOUT_ME.email}`} className="p-4 rounded-full glass hover:bg-white/10 text-slate-400 hover:text-white transition-all hover:-translate-y-2 border border-white/5 hover:border-white/20 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <Mail className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-[10px] text-slate-400 uppercase tracking-[0.3em] font-medium">Scroll</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }} 
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[1px] h-16 bg-gradient-to-b from-cyan-400 to-transparent" 
        />
      </motion.div>
    </section>
  );
}
