"use client";

import { motion } from "framer-motion";
import { Bot, Code, Play, CheckCircle2, SlidersHorizontal, Settings2, Sparkles, MessageSquare, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ChatbotBuilderPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">AI Chatbot Builder</h1>
                    <p className="text-muted-foreground">Train and deploy custom AI agents for your website.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-full border-white/20 bg-white/5 hover:bg-white/10 gap-2">
                        <Play className="w-4 h-4 fill-white text-white" /> Test Agent
                    </Button>
                    <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                        <Code className="w-4 h-4" /> Get Embed Code
                    </Button>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 flex-1">
                {/* Settings Side */}
                <div className="flex flex-col gap-6">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <Bot className="w-4 h-4 text-primary" /> Agent Identity
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-medium text-muted-foreground mb-1 block">Agent Name</label>
                                <input type="text" defaultValue="Nivetix Assistant" className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-primary/50" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground mb-1 block">System Prompt</label>
                                <textarea rows={4} defaultValue="You are a helpful customer support agent for Nivetix AI. You answer questions concisely and politely." className="w-full bg-black/20 border border-white/10 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-primary/50" />
                            </div>
                            <div>
                                <label className="text-xs font-medium text-muted-foreground mb-1 block">Creativity (Temperature)</label>
                                <div className="flex items-center gap-4">
                                    <input type="range" min="0" max="100" defaultValue="30" className="flex-1 accent-primary" />
                                    <span className="text-sm font-medium text-white">0.3</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                        <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                            <SlidersHorizontal className="w-4 h-4 text-secondary" /> Knowledge Base
                        </h3>
                        <div className="space-y-3">
                            <div className="p-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 flex justify-between items-center">
                                <span className="text-sm text-emerald-400 font-medium flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4" /> Help Center Docs
                                </span>
                                <span className="text-xs text-muted-foreground">Updated 1h ago</span>
                            </div>
                            <div className="p-3 rounded-lg border border-white/10 bg-black/20 flex justify-between items-center">
                                <span className="text-sm text-white/80 font-medium">Pricing Pages</span>
                                <Button variant="ghost" size="sm" className="h-6 text-xs text-primary">Sync Now</Button>
                            </div>
                            <Button variant="outline" className="w-full border-dashed border-white/20 mt-2 bg-transparent text-muted-foreground hover:text-white">
                                + Add Data Source
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Chat Preview */}
                <div className="lg:col-span-2 rounded-xl border border-white/10 bg-white/5 p-0 backdrop-blur-xl flex flex-col overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

                    <div className="border-b border-white/10 px-6 py-4 flex justify-between items-center bg-black/20">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary p-[1px]">
                                <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                                    <Bot className="w-5 h-5 text-primary" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-semibold text-white text-sm">Nivetix Assistant Preview</h3>
                                <span className="text-xs text-emerald-400 flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" /> Online
                                </span>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-white">
                            <Settings2 className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto min-h-[400px]">
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-primary" />
                            </div>
                            <div className="bg-white/10 border border-white/5 p-3 rounded-2xl rounded-tl-sm text-sm text-white/90 leading-relaxed shadow-sm">
                                Hi! I'm the Nivetix AI Assistant trained on your company data. How can I help you today?
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="flex gap-3 max-w-[80%] ml-auto justify-end">
                            <div className="bg-primary p-3 rounded-2xl rounded-tr-sm text-sm text-white leading-relaxed shadow-md">
                                Can you tell me about the Enterprise pricing plan?
                            </div>
                        </motion.div>

                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }} className="flex gap-3 max-w-[80%]">
                            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                <Bot className="w-4 h-4 text-primary" />
                            </div>
                            <div className="bg-white/10 border border-white/5 p-3 rounded-2xl rounded-tl-sm text-sm text-white/90 leading-relaxed shadow-sm border-l-2 border-l-primary relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-1 opacity-20"><Sparkles className="w-8 h-8" /></div>
                                The Enterprise plan is a custom-tailored package for high-volume operations. It includes everything in Pro, plus a dedicated account manager, custom API integrations, and SLA guarantees. Would you like me to connect you with sales?
                            </div>
                        </motion.div>
                    </div>

                    <div className="p-4 bg-black/40 border-t border-white/10">
                        <div className="relative">
                            <input type="text" placeholder="Type a message to test..." className="w-full bg-white/5 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors" />
                            <Button size="icon" className="absolute right-1.5 top-1.5 h-8 w-8 rounded-full bg-primary hover:bg-primary/90 text-white">
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                        <p className="text-center text-[10px] text-muted-foreground mt-2">Powered by Nivetix LLM Gateway</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Missing ArrowRight from lucide-react import above! I'll just use what's imported.
// Wait, I didn't import ArrowRight. Oh, I can just write it.
