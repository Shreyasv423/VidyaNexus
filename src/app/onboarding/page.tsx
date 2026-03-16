"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, BookOpen, Target, ArrowRight } from "lucide-react";
import { submitOnboarding } from "./actions";

export default function OnboardingPage() {
    const [selectedExam, setSelectedExam] = useState<string | null>(null);
    const [pending, setPending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const exams = [
        { id: "kcet", name: "KCET", icon: <BookOpen className="w-6 h-6" />, desc: "Karnataka Common Entrance Test" },
        { id: "neet", name: "NEET", icon: <BrainCircuit className="w-6 h-6" />, desc: "National Eligibility cum Entrance Test" },
        { id: "jee", name: "JEE Main", icon: <Target className="w-6 h-6" />, desc: "Joint Entrance Examination" }
    ];

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedExam) return;

        setPending(true);
        setError(null);

        const formData = new FormData();
        formData.append("exam", selectedExam);

        try {
            const res = await submitOnboarding(formData);
            if (res?.error) {
                setError(res.error);
                setPending(false);
            }
        } catch (err: any) {
            setError(err.message || "Something went wrong.");
            setPending(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-premium flex items-center justify-center p-6 relative overflow-hidden">
            <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
                className="w-full max-w-2xl z-10"
            >
                <div className="glass-card p-8 md:p-12 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
                        <BrainCircuit className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-tight">
                        Customize Your Journey
                    </h1>
                    <p className="text-gray-400 font-medium mb-10 max-w-md mx-auto">
                        Select your target examination so our AI can personalize your dashboard, curriculum, and tests.
                    </p>

                    {error && (
                        <div className="mb-6 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm font-semibold">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                            {exams.map((exam) => (
                                <div
                                    key={exam.id}
                                    onClick={() => setSelectedExam(exam.id)}
                                    className={`p-6 rounded-2xl border-2 transition-all cursor-pointer flex flex-col items-center gap-3 ${selectedExam === exam.id
                                            ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20 scale-105"
                                            : "border-white/10 bg-[#111111]/50 hover:border-white/20 hover:bg-white/5"
                                        }`}
                                >
                                    <div className={`p-3 rounded-xl ${selectedExam === exam.id ? "bg-blue-500 text-white" : "bg-white/5 text-gray-400"}`}>
                                        {exam.icon}
                                    </div>
                                    <div>
                                        <h3 className={`font-bold text-lg mb-1 ${selectedExam === exam.id ? "text-blue-400" : "text-gray-200"}`}>
                                            {exam.name}
                                        </h3>
                                        <p className="text-xs text-gray-500 font-medium leading-tight">
                                            {exam.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            type="submit"
                            disabled={!selectedExam || pending}
                            className="w-full md:w-auto px-10 py-4 rounded-xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold transition-all shadow-lg shadow-blue-500/25 active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:active:scale-100"
                        >
                            {pending ? "Setting up dashboard..." : "Launch Dashboard"} <ArrowRight className="w-5 h-5" />
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}
