
import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ChevronRight, BookOpen, MessageCircle, Heart } from "lucide-react";
import { PATHS } from "@/lib/constants";
import { PATH_CONTENT } from "@/lib/path-content";

// Force dynamic rendering (or use generateStaticParams)
export const dynamic = "force-dynamic";

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    return PATHS.map((path) => ({
        slug: path.id,
    }));
}

export default async function PathPage({ params }: PageProps) {
    const { slug } = await params;
    const pathConfig = PATHS.find((p) => p.id === slug);

    if (!pathConfig) {
        notFound();
    }

    const content = PATH_CONTENT[slug] || {
        sections: [
            {
                title: "Coming Soon",
                content: `The path of ${pathConfig.title} is currently being documented. Please check back soon.`,
            },
        ],
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-slate-200">
            {/* Navigation / Header */}
            <nav className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-white/70 border-b border-slate-200/50">
                <Link
                    href="/"
                    className="flex items-center space-x-2 text-slate-600 hover:text-slate-900 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                    <span className="font-medium">The Compass</span>
                </Link>
                <div className="text-sm font-semibold text-slate-400 uppercase tracking-widest hidden md:block">
                    {pathConfig.title} Path
                </div>
            </nav>

            {/* Hero Section */}
            <header
                className="relative pt-32 pb-20 px-6 md:px-12 overflow-hidden text-white"
                style={{
                    background: `linear-gradient(135deg, ${pathConfig.gradientStart}, ${pathConfig.gradientEnd})`,
                }}
            >
                <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                <div className="max-w-4xl mx-auto relative z-10">
                    <div className="flex items-center space-x-2 text-sm md:text-base opacity-80 mb-6">
                        <Link href="/" className="hover:underline">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span>Path of {pathConfig.title}</span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
                        {pathConfig.heroHeadline}
                    </h1>
                    <p className="text-lg md:text-2xl opacity-90 font-light max-w-2xl">
                        {pathConfig.description}
                    </p>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto px-6 py-16 space-y-24">
                {content.sections.map((section, index) => (
                    <section key={index} className="space-y-6 group">
                        <div className="flex items-baseline space-x-4">
                            <span className="text-5xl font-bold text-slate-200 group-hover:text-slate-300 transition-colors">0{index + 1}</span>
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900">{section.title}</h2>
                                {section.subtitle && (
                                    <span className="text-lg text-slate-500 font-medium">{section.subtitle}</span>
                                )}
                            </div>
                        </div>

                        <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-3xl ml-auto mr-0 pl-4 md:pl-16 border-l-2 border-slate-200">
                            {section.content}
                        </p>

                        {section.quote && (
                            <blockquote className="relative p-8 mt-8 bg-slate-100/50 rounded-2xl border-l-4 border-slate-900 mx-4 md:mx-16">
                                <p className="font-serif text-xl md:text-2xl text-slate-800 italic mb-4">
                                    "{section.quote.text}"
                                </p>
                                <footer className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                                    — {section.quote.source}
                                </footer>
                            </blockquote>
                        )}
                    </section>
                ))}
            </main>

            {/* Footer / CTA */}
            <footer className="bg-slate-950 text-white py-20 px-6">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h3 className="text-2xl md:text-3xl font-semibold">
                        Where to Next?
                    </h3>
                    <p className="text-slate-400 max-w-xl mx-auto">
                        Content is just the beginning. Connect with a mentor, read related articles, or explore another path.
                    </p>

                    <div className="flex flex-col md:flex-row justify-center gap-4 pt-4">
                        <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-white text-slate-950 rounded-full font-bold hover:bg-slate-200 transition-colors">
                            <BookOpen className="w-5 h-5" />
                            <span>Read Related Articles</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 px-6 py-3 border border-slate-700 rounded-full font-bold hover:bg-slate-800 transition-colors text-slate-300">
                            <MessageCircle className="w-5 h-5" />
                            <span>Ask a Scholar</span>
                        </button>
                    </div>
                </div>
            </footer>
        </div>
    );
}
