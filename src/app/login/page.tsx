"use client";

import { motion } from "framer-motion";
import { Zap, ArrowRight, Github, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-background flex flex-col md:flex-row">
            <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[150px] rounded-full pointer-events-none" />

            {/* Left Form Area */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-24 relative z-10 min-h-screen">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md"
                >
                    <div className="flex items-center gap-2 mb-12">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                            <Zap className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                            Nivetix AI
                        </span>
                    </div>

                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back</h2>
                    <p className="text-muted-foreground mb-8">Sign in to your operating system to continue.</p>

                    <form className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-white/80 block mb-1.5">Work Email</label>
                            <input type="email" defaultValue="founder@elite.inc" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all font-medium" />
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1.5">
                                <label className="text-sm font-medium text-white/80 block">Password</label>
                                <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                            </div>
                            <input type="password" defaultValue="********" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all font-medium tracking-widest" />
                        </div>

                        <Button asChild className="w-full h-12 text-base font-semibold bg-white text-black hover:bg-neutral-200 mt-6 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                            <Link href="/dashboard">Sign In <ArrowRight className="w-4 h-4 ml-2" /></Link>
                        </Button>
                    </form>

                    <div className="mt-8 flex items-center gap-4 before:h-px before:flex-1 before:bg-white/10 after:h-px after:flex-1 after:bg-white/10">
                        <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Or continue with</span>
                    </div>

                    <div className="mt-6 flex gap-4">
                        <Button variant="outline" className="flex-1 h-12 border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2">
                            <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true"><path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" /><path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" /><path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" /><path d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z" fill="#34A853" /></svg>
                            Google
                        </Button>
                        <Button variant="outline" className="flex-1 h-12 border-white/10 bg-white/5 hover:bg-white/10 text-white gap-2">
                            <Github className="w-5 h-5" />
                            GitHub
                        </Button>
                    </div>

                    <p className="text-center text-sm text-muted-foreground mt-8">
                        Don't have an account? <Link href="/register" className="text-white hover:underline font-medium">Request Access</Link>
                    </p>
                </motion.div>
            </div>

            {/* Right Visual Area */}
            <div className="hidden md:flex w-1/2 relative overflow-hidden items-center justify-center border-l border-white/10 bg-black/40">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />
                <div className="absolute w-[800px] h-[800px] bg-gradient-to-br from-primary/30 to-secondary/30 rounded-full blur-[100px] animate-pulse pointer-events-none" />

                <div className="relative z-10 p-12 max-w-lg">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-2xl relative"
                    >
                        <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary/20 border border-primary/50 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-primary" />
                        </div>
                        <h3 className="text-2xl font-semibold text-white mb-4 leading-snug">"Nivetix OS replaced five different enterprise tools and saved us thousands a month."</h3>
                        <div className="flex items-center gap-4 mt-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-red-500 to-orange-500" />
                            <div>
                                <p className="font-medium text-white">Sarah Jenkins</p>
                                <p className="text-sm text-muted-foreground">VP of Operations, Synthetix</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
