"use client";

import React from "react";
import { motion } from "framer-motion";
import { BrainCircuit, Rocket, Target, Zap, ChevronRight, BookOpen, Star, Sparkles } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
    const containerVariants: any = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants: any = {
        hidden: { y: 30, opacity: 0, scale: 0.95 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring", stiffness: 100, damping: 20 }
        },
    };

    return (
        <div className="min-h-screen bg-gradient-premium text-gray-100 font-sans selection:bg-blue-500/30">

            {/* Navigation Layer */}
            <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5 backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                            <BrainCircuit className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white hover:text-blue-400 transition-colors cursor-pointer">
                            Vidya<span className="text-blue-500">Nexus</span>
                        </span>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <Link href="#features" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Features</Link>
                        <Link href="#testimonials" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Success Stories</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="hidden md:inline-flex text-sm font-medium text-gray-300 hover:text-white transition-colors">
                            Log in
                        </Link>
                        <Link href="/login" className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 active:scale-95 flex items-center gap-2">
                            Get Started <ChevronRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </nav>

            <main className="pt-32 pb-24 overflow-hidden relative">
                {/* Background Ambient Glows */}
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
                <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">

                    {/* Hero Section */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        className="flex flex-col items-center text-center max-w-4xl mx-auto mt-16 lg:mt-24 space-y-8"
                    >
                        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/20 bg-blue-500/10 backdrop-blur-md">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-semibold text-blue-300">Introducing VidyaNexus AI</span>
                        </motion.div>

                        <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
                            Outsmart Your Exams with <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
                                Cognitive Intelligence.
                            </span>
                        </motion.h1>

                        <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-400 max-w-2xl font-medium leading-relaxed">
                            Stop guessing what to study. Our AI engine pinpoints your weaknesses, predicts your rank, and crafts a hyper-personalized roadmap for KCET, NEET, and UPSC across India.
                        </motion.p>

                        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-5 pt-4">
                            <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-base font-bold transition-all shadow-xl shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1 flex items-center justify-center gap-2">
                                <Rocket className="w-5 h-5" /> Launch Dashboard
                            </Link>
                            <button className="w-full sm:w-auto px-8 py-4 rounded-xl glass hover:bg-white/10 text-white text-base font-bold transition-all border border-white/10 hover:border-white/20 flex items-center justify-center gap-2">
                                <BookOpen className="w-5 h-5" /> View Curriculums
                            </button>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex items-center gap-8 pt-8 text-gray-400 text-sm font-medium">
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500" /> 150k+ Active Students</div>
                            <div className="flex items-center justify-center gap-1 text-yellow-400">
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <Star className="w-4 h-4 fill-yellow-400" />
                                <span className="text-gray-400 ml-1">4.9/5 Rating</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Features Grid */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, type: "spring" }}
                        className="mt-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        id="features"
                    >
                        {[
                            {
                                icon: <Target className="w-8 h-8 text-rose-400" />,
                                title: "Micro-Topic Analytics",
                                desc: "Don't just know you failed Physics. Know that 'Rotational Dynamics' is pulling you down.",
                                color: "group-hover:border-rose-500/30 group-hover:shadow-rose-500/20"
                            },
                            {
                                icon: <Zap className="w-8 h-8 text-yellow-400" />,
                                title: "Hyper-Adaptive Quizzes",
                                desc: "Every question is generated in real-time to challenge the very boundary of your current knowledge.",
                                color: "group-hover:border-yellow-500/30 group-hover:shadow-yellow-500/20"
                            },
                            {
                                icon: <BrainCircuit className="w-8 h-8 text-purple-400" />,
                                title: "24/7 AI Tutor",
                                desc: "Stuck at 2 AM? Our AI tutor explains complex concepts step-by-step just like an expert professor.",
                                color: "group-hover:border-purple-500/30 group-hover:shadow-purple-500/20"
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className={`group glass-card p-8 bg-gradient-to-b from-transparent to-[#1a1a1a] transition-all duration-500 ${feature.color} hover:-translate-y-2`}>
                                <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-6 shadow-inner ring-1 ring-white/10">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed font-medium">
                                    {feature.desc}
                                </p>
                            </div>
                        ))}
                    </motion.div>

                </div>
            </main>

            {/* Mini Footer */}
            <footer className="border-t border-white/5 py-10 mt-20 glass">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-gray-500 text-sm font-medium">© 2026 VidyaNexus AI. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Privacy Policy</a>
                        <a href="#" className="text-gray-500 hover:text-white transition-colors text-sm font-medium">Terms of Service</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
