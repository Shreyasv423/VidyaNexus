"use client";

import React from "react";
import { motion } from "framer-motion";
import { Send, BrainCircuit, Bot, User, RefreshCcw, MoreVertical, X } from "lucide-react";
import Link from "next/link";
import { useChat } from '@ai-sdk/react';

export default function AITutorPage() {
    // @ts-ignore
    const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
        initialMessages: [
            {
                id: '1',
                role: 'assistant',
                content: "Hello! I am your VidyaNexus AI Tutor. I notice you've been struggling with **Rotational Dynamics** lately. Would you like me to explain the concept of *Moment of Inertia* step-by-step?"
            }
        ]
    } as any);

    return (
        <div className="flex h-screen bg-[#050505] text-white">
            {/* Sidebar Navigation */}
            <aside className="hidden md:flex flex-col w-20 border-r border-white/5 bg-[#0a0a0a] items-center py-6 gap-8">
                <Link href="/dashboard" className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform">
                    <BrainCircuit className="w-6 h-6 text-white" />
                </Link>
                <div className="flex flex-col gap-4 flex-1 w-full px-4">
                    <div className="w-full aspect-square rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex items-center justify-center cursor-pointer relative group">
                        <Bot className="w-6 h-6" />
                        <span className="absolute left-full ml-4 px-3 py-1.5 bg-gray-800 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                            AI Tutor
                        </span>
                    </div>
                    <Link href="/dashboard" className="w-full aspect-square rounded-xl hover:bg-white/5 text-gray-500 hover:text-white flex items-center justify-center transition-colors relative group">
                        <User className="w-6 h-6" />
                        <span className="absolute left-full ml-4 px-3 py-1.5 bg-gray-800 text-white text-xs font-semibold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 pointer-events-none">
                            Dashboard
                        </span>
                    </Link>
                </div>
            </aside>

            {/* Main Chat Interface */}
            <main className="flex-1 flex flex-col h-full relative overflow-hidden bg-gradient-to-br from-[#0a0a0a] to-[#121212]">

                {/* Header */}
                <header className="h-16 flex items-center justify-between px-6 glass border-b border-white/5 shrink-0 z-10">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                            <Bot className="w-5 h-5 text-blue-400" />
                        </div>
                        <div>
                            <h1 className="font-semibold text-white tracking-tight text-sm">VidyaNexus Tutor</h1>
                            <p className="text-xs text-green-400 flex items-center gap-1 font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> Always online
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                            <RefreshCcw className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                        <Link href="/dashboard" className="md:hidden p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5">
                            <X className="w-5 h-5" />
                        </Link>
                    </div>
                </header>

                {/* Chat Area */}
                <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 flex flex-col">
                    {messages.map((msg: any, idx: number) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={idx}
                            className={`flex gap-4 max-w-3xl ${msg.role === "user" ? "self-end flex-row-reverse" : "self-start"}`}
                        >
                            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-lg ${msg.role === "user"
                                ? "bg-gradient-to-br from-purple-500 to-pink-600"
                                : "bg-gradient-to-br from-blue-500 to-indigo-600"
                                }`}>
                                {msg.role === "user" ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                            </div>
                            <div className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed ${msg.role === "user"
                                ? "bg-purple-600/20 border border-purple-500/20 text-white rounded-tr-sm"
                                : "glass-card border-white/5 text-gray-300 rounded-tl-sm shadow-xl"
                                }`}>
                                {msg.content}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Input Area */}
                <div className="p-4 md:p-6 bg-[#0a0a0a] border-t border-white/5 shrink-0 z-10 w-full flex justify-center pb-8 md:pb-6">
                    <form onSubmit={handleSubmit} className="w-full max-w-3xl relative flex items-center items-end">
                        <input
                            type="text"
                            value={input || ""}
                            onChange={handleInputChange}
                            placeholder="Ask anything about Rotational Dynamics..."
                            className="w-full pl-5 pr-14 py-4 rounded-2xl glass border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 transition-all shadow-lg"
                        />
                        <button
                            type="submit"
                            disabled={!(input || "").trim() || isLoading}
                            className="absolute right-3 p-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white transition-colors"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}
