"use client";

import { motion } from "framer-motion";
import { Sparkles, MousePointerClick, Target, ArrowRight, Eye, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function MarketingPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Marketing Intelligence</h1>
                    <p className="text-muted-foreground">AI-driven campaigns, A/B testing, and ROI tracking.</p>
                </div>
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                    <Sparkles className="w-4 h-4" /> Generate Campaign
                </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Col: A/B Testing Simulator */}
                <div className="lg:col-span-2 flex flex-col gap-6">
                    <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 relative overflow-hidden">
                        <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

                        <div className="mb-6 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                                    Live A/B Test Results <span className="flex h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1">SaaS Launch Q4 Email Sequence</p>
                            </div>
                            <Button variant="outline" size="sm" className="border-white/20 bg-white/5 hover:bg-white/10 gap-2">
                                <RefreshCcw className="w-3 h-3" /> Refresh
                            </Button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {/* Variant A */}
                            <div className="rounded-lg border border-white/5 bg-background/40 p-5">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-sm font-bold bg-white/10 text-white px-2 py-1 rounded">Variant A</span>
                                    <span className="text-xs text-muted-foreground">Original Copy</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground flex items-center gap-1"><Eye className="w-3 h-3" /> Open Rate</span>
                                            <span className="font-bold text-white">42.5%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: "42.5%" }} transition={{ duration: 1 }} className="h-full bg-white/40" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground flex items-center gap-1"><MousePointerClick className="w-3 h-3" /> Click Rate</span>
                                            <span className="font-bold text-white">12.1%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: "12.1%" }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-white/40" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Variant B (Winner) */}
                            <div className="rounded-lg border border-primary/30 bg-primary/5 p-5 relative overflow-hidden shadow-[0_0_30px_rgba(37,99,235,0.1)]">
                                <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-[10px] font-bold text-white rounded-bl-lg">WINNING (+18%)</div>

                                <div className="flex justify-between items-center mb-4 mt-2">
                                    <span className="text-sm font-bold bg-primary text-white px-2 py-1 rounded">Variant B</span>
                                    <span className="text-xs text-primary font-medium flex items-center gap-1"><Sparkles className="w-3 h-3" /> AI Generated</span>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground flex items-center gap-1"><Eye className="w-3 h-3" /> Open Rate</span>
                                            <span className="font-bold text-emerald-400">58.2%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: "58.2%" }} transition={{ duration: 1 }} className="h-full bg-emerald-500" />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-muted-foreground flex items-center gap-1"><MousePointerClick className="w-3 h-3" /> Click Rate</span>
                                            <span className="font-bold text-emerald-400">22.4%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: "22.4%" }} transition={{ duration: 1, delay: 0.2 }} className="h-full bg-emerald-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <Button className="bg-primary hover:bg-primary/90">Deploy Variant B to All</Button>
                        </div>
                    </div>
                </div>

                {/* Right Col: AI Suggestions */}
                <div className="flex flex-col gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl h-full">
                        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-primary" /> AI Campaign Insights
                        </h3>

                        <div className="space-y-4">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.2 }}
                                className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
                            >
                                <h4 className="font-medium text-emerald-400 text-sm mb-1">Optimal Send Time</h4>
                                <p className="text-sm text-white/80 leading-relaxed">Based on user activity, sending your next newsletter on <strong className="text-white">Tuesday at 10:30 AM EST</strong> will yield an 11% higher open rate.</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 }}
                                className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20"
                            >
                                <h4 className="font-medium text-orange-400 text-sm mb-1">Subject Line Fatigue</h4>
                                <p className="text-sm text-white/80 leading-relaxed">Your "Last Chance" subject lines are showing a 5% drop in conversions. Try focusing on benefit-driven hooks instead.</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.4 }}
                                className="p-4 rounded-lg bg-primary/10 border border-primary/20"
                            >
                                <h4 className="font-medium text-primary text-sm mb-1">New Audience Detected</h4>
                                <p className="text-sm text-white/80 leading-relaxed">Traffic from LinkedIn has increased by 40% this week. Generate a targeted ad sequence for this demographic?</p>
                                <Button variant="outline" size="sm" className="mt-3 w-full border-primary/30 text-primary hover:bg-primary/20">Generate Sequence</Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
