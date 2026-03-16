"use client";

import React, { useState } from "react";
import {
  Brain,
  Target,
  LineChart,
  BookOpen,
  MessageCircleQuestion,
  Trophy,
  Flame,
  ChevronRight,
  TrendingUp,
  AlertTriangle,
  PlayCircle,
  Menu,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const sidebarItems = [
    { name: "Dashboard", icon: <LineChart className="w-5 h-5" />, active: true },
    { name: "Smart Test Engine", icon: <Target className="w-5 h-5" /> },
    { name: "Revision Mode", icon: <BookOpen className="w-5 h-5" /> },
    { name: "AI Tutor", icon: <MessageCircleQuestion className="w-5 h-5" /> },
    { name: "Rank Predictor", icon: <Trophy className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-gradient-premium text-gray-100 font-sans flex overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : (typeof window !== "undefined" && window.innerWidth >= 1024) ? 0 : -300 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="fixed lg:static w-72 h-screen z-50 glass border-r flex flex-col pt-6 shrink-0"
      >
        <div className="flex items-center justify-between px-8 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              Rank<span className="text-blue-500">Nova</span>
            </h1>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {sidebarItems.map((item) => {
            const Wrapper: any = item.name === "AI Tutor" ? Link : "button";
            const props: any = item.name === "AI Tutor" ? { href: "/dashboard/tutor" } : {};
            return (
              <Wrapper
                key={item.name}
                {...props}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-300 font-medium ${item.active
                  ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-inner"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                {item.icon}
                {item.name}
              </Wrapper>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <div className="glass-card rounded-2xl p-5 border border-white/5 bg-gradient-to-b from-blue-900/20 to-transparent">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                <Brain className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-white">AI Assistant</p>
            </div>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Your weakness in Thermodynamics has dropped by 12% today!
            </p>
            <button className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-blue-500/25">
              Review Plan
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto w-full relative">
        <header className="sticky top-0 z-30 glass border-b border-white/5 px-6 lg:px-10 py-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 -ml-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div>
              <h2 className="text-2xl font-bold text-white tracking-tight">Dashboard</h2>
              <p className="text-sm text-gray-400 mt-1 hidden sm:block text-gradient">Welcome back, Arjun!</p>
            </div>
          </div>

          <div className="flex items-center gap-4 border border-orange-500/20 bg-orange-500/5 px-4 py-2 rounded-full backdrop-blur-md">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span className="font-bold text-orange-400 text-sm">14 Day Streak!</span>
          </div>
        </header>

        <div className="p-6 lg:p-10 max-w-7xl mx-auto space-y-8 pb-24">

          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-blue-500/10 rounded-xl">
                  <Target className="w-6 h-6 text-blue-400" />
                </div>
                <span className="flex items-center gap-1 text-emerald-400 text-sm font-semibold px-2 py-1 bg-emerald-400/10 rounded-lg">
                  <TrendingUp className="w-3 h-3" /> +2.4%
                </span>
              </div>
              <h3 className="text-4xl font-bold text-white mb-1">78.5%</h3>
              <p className="text-sm text-gray-400 font-medium">Global Accuracy</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 border-purple-500/20 relative overflow-hidden"
            >
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl" />
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className="p-3 bg-purple-500/10 rounded-xl">
                  <Trophy className="w-6 h-6 text-purple-400" />
                </div>
              </div>
              <h3 className="text-4xl font-bold text-white mb-1 relative z-10">4,250</h3>
              <p className="text-sm text-gray-400 font-medium relative z-10">Estimated Rank (JEE Main)</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 border-red-500/10"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-red-500/10 rounded-xl">
                  <AlertTriangle className="w-6 h-6 text-red-400" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1 line-clamp-1">Rotational Dynamics</h3>
              <p className="text-sm text-gray-400 font-medium">Critical Weakness</p>
              <div className="mt-4 w-full bg-surface-hover rounded-full h-1.5 overflow-hidden">
                <div className="bg-red-500 h-full w-[35%] rounded-full shrink-0" />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* AI Daily Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
                  <SparklesIcon className="text-purple-400 w-6 h-6" />
                  AI Daily Plan
                </h3>
                <button className="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                  View full schedule <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                {[
                  { title: "Review Kinematics Mistakes", duration: "45 min", type: "Revision", priority: "High", completed: true },
                  { title: "Solve 20 Moderate Integration Qs", duration: "1.5 hr", type: "Practice", priority: "Medium", completed: false },
                  { title: "Watch 'Electrostatics Base Concepts'", duration: "30 min", type: "Concept", priority: "High", completed: false }
                ].map((task, i) => (
                  <div key={i} className={`glass-card p-5 border-l-4 transition-all duration-300 cursor-pointer ${task.completed ? "border-l-emerald-500 opacity-60" : "border-l-blue-500 hover:scale-[1.01]"
                    }`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${task.completed ? "border-emerald-500 bg-emerald-500/20" : "border-gray-500"
                          }`}>
                          {task.completed && <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />}
                        </div>
                        <div>
                          <h4 className={`text-lg font-semibold ${task.completed ? "text-gray-400 line-through" : "text-white"}`}>
                            {task.title}
                          </h4>
                          <div className="flex items-center gap-3 mt-1.5">
                            <span className="text-xs font-semibold text-gray-400 bg-surface-hover px-2.5 py-1 rounded-md">
                              {task.duration}
                            </span>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${task.type === 'Revision' ? 'text-purple-400 bg-purple-400/10' :
                              task.type === 'Practice' ? 'text-blue-400 bg-blue-400/10' :
                                'text-orange-400 bg-orange-400/10'
                              }`}>
                              {task.type}
                            </span>
                          </div>
                        </div>
                      </div>
                      {!task.completed && (
                        <button className="p-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-white transition-colors shadow-lg shadow-blue-500/25">
                          <PlayCircle className="w-5 h-5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Weak Topics Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <h3 className="text-xl font-bold text-white tracking-tight">Focus Areas</h3>
              <div className="glass-card p-6 h-[calc(100%-3rem)] bg-gradient-to-br from-[#121212] to-[#1a1a1a]">
                <div className="space-y-6">
                  {[
                    { name: "Rotational Dynamics", score: 35, color: "bg-red-500" },
                    { name: "Organic Chemistry", score: 48, color: "bg-orange-500" },
                    { name: "Complex Numbers", score: 62, color: "bg-yellow-500" },
                    { name: "Optics", score: 71, color: "bg-blue-500" },
                  ].map((topic, i) => (
                    <div key={i}>
                      <div className="flex justify-between items-end mb-2">
                        <span className="font-semibold text-gray-200 text-sm">{topic.name}</span>
                        <span className="text-xs font-bold text-gray-400">{topic.score}% Mastery</span>
                      </div>
                      <div className="w-full bg-black/40 rounded-full h-2.5 border border-white/5 overflow-hidden">
                        <motion.div
                          className={`h-full ${topic.color} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${topic.score}%` }}
                          transition={{ delay: 0.6 + i * 0.1, duration: 1, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-10 p-5 rounded-xl border border-blue-500/20 bg-blue-500/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-blue-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  <h4 className="font-bold text-white mb-2 text-sm">Need deep conceptual help?</h4>
                  <p className="text-xs text-gray-400 mb-4">Our AI Tutor can explain Rotational Dynamics step-by-step.</p>
                  <Link href="/dashboard/tutor" className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                    <MessageCircleQuestion className="w-4 h-4" /> Ask AI Tutor
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SparklesIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
