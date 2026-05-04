"use client";

import { ABOUT_ME } from "@/data";
import { Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-xl font-semibold text-white mb-2">{ABOUT_ME.name}</h2>
            <p className="text-slate-400 text-xs">{ABOUT_ME.role}</p>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href={ABOUT_ME.linkedin} 
              target="_blank" 
              className="p-2 rounded-full glass hover:bg-indigo-500 hover:text-white text-slate-400 transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </Link>
            <Link 
              href={`mailto:${ABOUT_ME.email}`} 
              className="p-2 rounded-full glass hover:bg-cyan-500 hover:text-white text-slate-400 transition-all"
            >
              <Mail className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/5 text-center text-slate-500 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} {ABOUT_ME.name}. All rights reserved.</p>
          <p>
            Designed & Built with <span className="text-indigo-400">Next.js</span> & <span className="text-cyan-400">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
