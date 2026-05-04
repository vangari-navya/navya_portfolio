"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, ExternalLink } from "lucide-react";
import { ABOUT_ME } from "@/data";
import Link from "next/link";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  const contactMethods = [
    {
      title: "Email",
      value: ABOUT_ME.email,
      href: `mailto:${ABOUT_ME.email}`,
      icon: <Mail className="w-8 h-8" />,
      color: "from-indigo-500 to-cyan-500",
      shadow: "shadow-indigo-500/20",
    },
    {
      title: "Phone",
      value: "6303197312",
      href: "tel:6303197312",
      icon: <Phone className="w-8 h-8" />,
      color: "from-purple-500 to-pink-500",
      shadow: "shadow-purple-500/20",
    },
    {
      title: "LinkedIn",
      value: "Navya Vangari",
      href: ABOUT_ME.linkedin,
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>,
      color: "from-cyan-500 to-blue-500",
      shadow: "shadow-cyan-500/20",
    }
  ];

  return (
    <section id="contact" ref={containerRef} className="py-16 relative overflow-hidden">
      {/* Background Parallax */}
      <motion.div 
        style={{ y: yBg }} 
        className="absolute inset-0 z-0 opacity-30 pointer-events-none"
      >
        <div className="absolute top-[10%] left-[30%] w-[40rem] h-[40rem] bg-indigo-600/20 rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] right-[30%] w-[40rem] h-[40rem] bg-purple-600/20 rounded-full blur-[150px]" />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
            Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full mb-8" />
          <p className="text-slate-400 text-lg font-light">
            I&apos;m always open to discussing new opportunities, creative ideas, or visions to bring to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {contactMethods.map((method, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group h-full"
            >
              <Link href={method.href} target={method.title === "LinkedIn" ? "_blank" : undefined} className="block h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-500`} />
                
                <div className={`h-full glass p-10 rounded-3xl border border-white/5 hover:border-white/20 transition-all duration-300 flex flex-col items-center text-center shadow-lg hover:shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] group-hover:${method.shadow}`}>
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${method.color} p-[2px] mb-8 group-hover:scale-110 transition-transform duration-500`}>
                    <div className="w-full h-full bg-[#0a0a0f] rounded-2xl flex items-center justify-center text-slate-200 group-hover:text-white transition-colors">
                      {method.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-slate-200 mb-3 group-hover:text-white transition-colors">
                    {method.title}
                  </h3>
                  
                  <p className="text-slate-400 font-light text-base break-all group-hover:text-slate-300 transition-colors">
                    {method.value}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-xs font-medium text-slate-500 group-hover:text-indigo-400 transition-colors">
                    <span>Reach out</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
