
"use client";

import { useState } from "react";
import Compass from "@/components/Compass";
import Hero from "@/components/Hero";
import { PathConfig } from "@/lib/constants";
import { ArrowDown } from "lucide-react";

export default function Home() {
  const [activePath, setActivePath] = useState<PathConfig | null>(null);

  const scrollToIntro = () => {
    document.getElementById("intro")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-slate-900/10 rounded-full blur-[80px]" />
      </div>

      {/* Hero & Compass Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 md:p-8">
        <nav className="absolute top-8 left-8 text-xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
          Your Compass
        </nav>

        <div className="w-full max-w-4xl flex flex-col items-center space-y-8 mt-10 md:mt-0">
          <Hero activePath={activePath} />

          <div className="w-full flex justify-center py-8">
            <Compass onHoverPath={setActivePath} />
          </div>

          <div className="pt-12 animate-bounce cursor-pointer opacity-50 hover:opacity-100 transition-opacity" onClick={scrollToIntro}>
            <ArrowDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Universal Introduction Section */}
      <section id="intro" className="relative z-10 py-24 px-6 md:px-12 bg-slate-950/80 backdrop-blur-sm border-t border-slate-900">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400">
              The Universal Invitation
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              We live in an age of noise. Conflicting ideologies, fragmented truths, and endless distractions.
              The Compass is designed to help you navigate through the noise to find the signal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mt-12">
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
              <h3 className="text-xl font-semibold text-indigo-400 mb-3">Not Just a Religion</h3>
              <p className="text-slate-400">
                Islam is not merely a cultural identity or a set of rituals. It is the natural disposition of the human soul (Fitra)—a return to the unforced state of connection with the Creator.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-colors">
              <h3 className="text-xl font-semibold text-teal-400 mb-3">A Coherent Worldview</h3>
              <p className="text-slate-400">
                From the subatomic particle to the movement of galaxies, everything follows a law. We invite you to explore the law that governs your own heart and purpose.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 text-center text-slate-600 text-sm">
        &copy; {new Date().getFullYear()} Your Compass. All Rights Reserved.
      </footer>
    </main>
  );
}
