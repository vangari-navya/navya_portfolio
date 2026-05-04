"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS } from "@/data";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="projects" ref={containerRef} className="py-16 relative overflow-hidden">
      {/* Background Parallax */}
      <motion.div 
        style={{ y: yBg }} 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
      >
        <div className="absolute top-[20%] left-[5%] w-72 h-72 bg-indigo-600/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[5%] w-72 h-72 bg-purple-600/20 rounded-full blur-[120px]" />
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
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Creations</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8" />
          <p className="text-slate-400 text-lg font-light">
            A curated selection of my technical endeavors, highlighting enterprise-grade architecture and interactive user experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {PROJECTS.map((project, idx) => {
            return (
              <ProjectCard key={project.id} project={project} index={idx} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: { id: string; title: string; description: string; techStack: string[]; link: string }, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Create a slight parallax effect for each card individually
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.3, 1, 1, 0.5]);

  return (
    <motion.div
      ref={cardRef}
      style={{ y: index % 3 === 1 ? y : undefined, opacity }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative h-full glass flex flex-col rounded-3xl p-1 overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_-10px_rgba(99,102,241,0.4)] ${index % 3 === 1 ? 'lg:mt-12' : index % 3 === 2 ? 'lg:mt-24' : ''} ${index % 2 === 1 ? 'md:mt-16 lg:mt-0' : ''}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative flex-1 bg-[#0a0a0f] rounded-[22px] p-6 flex flex-col z-10 border border-white/5 group-hover:border-indigo-500/30 transition-colors">
        <div className="flex justify-between items-start mb-5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center border border-indigo-500/30 text-indigo-300 font-bold text-xl shadow-inner shadow-indigo-500/20">
            {project.title.charAt(0)}
          </div>
          <div className="flex gap-3">
            {project.link && (
              <Link
                href={project.link}
                target="_blank"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-indigo-500 hover:text-white text-slate-400 transition-all hover:scale-110 hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]"
              >
                <ExternalLink className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        <h3 className="text-2xl font-semibold text-slate-100 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all">
          {project.title}
        </h3>
        
        <p className="text-slate-400 leading-relaxed mb-5 flex-1 font-light">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          {project.techStack.map((tech: string, i: number) => (
            <span
              key={i}
              className="px-4 py-1.5 text-[10px] font-semibold tracking-wide rounded-full bg-white/5 text-slate-300 border border-white/10 group-hover:border-indigo-500/30 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
