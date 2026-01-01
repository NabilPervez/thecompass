
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { PathConfig } from "@/lib/constants";

interface HeroProps {
    activePath: PathConfig | null;
}

export default function Hero({ activePath }: HeroProps) {
    return (
        <div className="text-center max-w-2xl mx-auto mb-12 min-h-[180px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activePath ? activePath.id : "default"}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                >
                    <h1
                        className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r pb-2"
                        style={{
                            backgroundImage: activePath
                                ? `linear-gradient(to right, ${activePath.gradientStart}, ${activePath.gradientEnd})`
                                : "linear-gradient(to right, #94a3b8, #f1f5f9)", // slate-400 to slate-100
                        }}
                    >
                        {activePath ? activePath.heroHeadline : "Find Your Path to Clarity"}
                    </h1>
                    <p className="text-lg md:text-xl text-slate-400 font-light">
                        {activePath
                            ? activePath.description
                            : "A guidance engine for the modern seeker. Where does your journey begin?"}
                    </p>
                    {activePath && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="pt-2 text-sm text-slate-500 uppercase tracking-widest font-semibold"
                        >
                            For the {activePath.targetAudience}
                        </motion.div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
