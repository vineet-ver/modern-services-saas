"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, LineChart, MessageSquare, Zap, CheckCircle2, Megaphone, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 selection:text-primary-foreground overflow-x-hidden">

      {/* GLOWING BACKGROUND ORBS */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/20 blur-[150px] rounded-full pointer-events-none" />

      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/50 backdrop-blur-xl transition-all">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              <Zap className="h-4 w-4 text-primary" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
              Nivetix AI
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#testimonials" className="hover:text-white transition-colors">Testimonials</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-white transition-colors">
              Log in
            </Link>
            <Button asChild className="rounded-full px-6 bg-white text-black hover:bg-neutral-200">
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 flex flex-col items-center justify-center min-h-[90vh] text-center px-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8 backdrop-blur-md"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          Nivetix OS 2.0 is now live
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter max-w-5xl mx-auto leading-tight"
        >
          AI-Powered Automation for{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient">
            Elite Service Businesses
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Replace 7 tools with one intelligent operating system. Experience the future of business management with predictive AI and autonomous workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md mx-auto"
        >
          <Button asChild size="lg" className="rounded-full h-14 px-8 text-base bg-white text-black hover:bg-neutral-200 shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all">
            <Link href="/dashboard">
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full h-14 px-8 text-base border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-md">
            <Link href="#demo">Book a Demo</Link>
          </Button>
        </motion.div>

        {/* MOCKUP DASHBOARD PREVIEW */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="mt-20 w-full max-w-6xl mx-auto relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          <div className="relative rounded-2xl border border-white/10 bg-background/80 backdrop-blur-2xl p-2 shadow-2xl overflow-hidden aspect-video">
            <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
              <span className="text-muted-foreground font-mono text-sm">(Interactive Dashboard UI Animation Placeholder)</span>
            </div>
            {/* Window controls */}
            <div className="absolute top-4 left-4 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-24 relative z-10 bg-black/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">An Operating System for Growth</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to scale your service business, packaged in a breathtaking unified interface.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "AI Smart CRM", desc: "Predictive lead scoring ensures you follow up with the right prospect at the right time.", icon: Users, color: "from-blue-500/20 to-cyan-500/20", iconColor: "text-cyan-400" },
              { title: "Financial Intelligence", desc: "Animated real-time graphs showing MRR, pipeline value, and growth trajectories.", icon: LineChart, color: "from-emerald-500/20 to-teal-500/20", iconColor: "text-emerald-400" },
              { title: "WhatsApp Automation", desc: "Sequence campaigns natively integrated with your CRM states.", icon: MessageSquare, color: "from-purple-500/20 to-pink-500/20", iconColor: "text-purple-400" },
              { title: "Smart Invoicing", desc: "Stripe-integrated one-click branded invoices with automated payment reminders.", icon: ArrowRight, color: "from-orange-500/20 to-red-500/20", iconColor: "text-orange-400" },
              { title: "Marketing AI", desc: "Multi-channel broadcast system with AI-generated high-converting copy.", icon: Megaphone, color: "from-yellow-500/20 to-amber-500/20", iconColor: "text-yellow-400" },
              { title: "Custom Agent", desc: "Train your own website chatbot on your company's knowledge base in one click.", icon: Bot, color: "from-indigo-500/20 to-blue-500/20", iconColor: "text-indigo-400" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 hover:bg-white/10 transition-colors backdrop-blur-sm overflow-hidden"
              >
                <div className={`absolute -right-10 -top-10 w-40 h-40 bg-gradient-to-br ${feature.color} blur-3xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity`} />
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6 border border-white/20">
                    <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING TABLE */}
      <section id="pricing" className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Simple, Transparent Pricing</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Start free. Upgrade when you need more power.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* STARTER */}
            <div className="rounded-3xl border border-white/10 bg-background/50 p-8 backdrop-blur-xl hover:border-white/20 transition-all flex flex-col relative overflow-hidden">
              <h3 className="text-xl font-medium text-white mb-2">Starter</h3>
              <p className="text-muted-foreground text-sm mb-6">For small service business</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$49</span>
                <span className="text-muted-foreground">/mo</span>
              </div>
              <Button variant="outline" className="w-full rounded-full border-white/20 bg-white/5 hover:bg-white/10 h-12 mb-8">Get Started</Button>
              <ul className="space-y-4 flex-1">
                {["Up to 5 team members", "Basic CRM Kanban", "Email Automations", "50 Invoices/month"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* PRO */}
            <div className="rounded-3xl border border-primary/50 bg-primary/5 p-8 backdrop-blur-xl relative overflow-hidden flex flex-col transform md:-translate-y-4 shadow-[0_0_50px_rgba(37,99,235,0.1)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-b-lg">
                MOST POPULAR
              </div>
              <h3 className="text-xl font-medium text-white mb-2 mt-4">Pro</h3>
              <p className="text-white/70 text-sm mb-6">For scaling agencies & firms</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">$149</span>
                <span className="text-primary-foreground/70">/mo</span>
              </div>
              <Button className="w-full rounded-full bg-primary hover:bg-primary/90 h-12 mb-8 text-primary-foreground shadow-[0_0_20px_rgba(37,99,235,0.4)] text-md font-semibold">Start Free Trial</Button>
              <ul className="space-y-4 flex-1">
                {["Unlimited team members", "AI Predictive Lead Scoring", "WhatsApp + SMS Sequences", "Unlimited Invoices & Stripe", "Advanced Financial Dashboard", "AI Chatbot Builder"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/90">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* ENTERPRISE */}
            <div className="rounded-3xl border border-white/10 bg-background/50 p-8 backdrop-blur-xl hover:border-white/20 transition-all flex flex-col relative overflow-hidden">
              <h3 className="text-xl font-medium text-white mb-2">Enterprise</h3>
              <p className="text-muted-foreground text-sm mb-6">For high-volume operations</p>
              <div className="mb-6">
                <span className="text-5xl font-bold text-white">Custom</span>
              </div>
              <Button variant="outline" className="w-full rounded-full border-white/20 bg-white/5 hover:bg-white/10 h-12 mb-8">Contact Sales</Button>
              <ul className="space-y-4 flex-1">
                {["Everything in Pro", "Dedicated Account Manager", "Custom API Integrations", "On-Premise Deployment Options", "SLA Guarantee", "Custom Data Training"].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="text-xl font-bold text-white">Nivetix AI</span>
          </div>
          <p className="text-muted-foreground text-sm">© 2026 Nivetix AI Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
