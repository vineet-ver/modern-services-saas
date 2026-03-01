"use client";

import { motion } from "framer-motion";
import { MessageSquareShare, Calendar, Users, ArrowRight, Clock, Plus, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const CAMPAIGNS = [
    { id: 1, name: "SaaS Onboarding Welcome Sequence", type: "Email + WhatsApp", status: "Active", sent: 1245, opened: "68%", clicked: "24%" },
    { id: 2, name: "Cold Lead Reactivation (Q3)", type: "WhatsApp Only", status: "Draft", sent: 0, opened: "-", clicked: "-" },
    { id: 3, name: "Enterprise Webinar Invite", type: "Email Only", status: "Completed", sent: 5000, opened: "42%", clicked: "12%" },
];

export default function CommunicationsPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Communications</h1>
                    <p className="text-muted-foreground">Automate WhatsApp and Email sequences.</p>
                </div>
                <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                    <Plus className="w-4 h-4" /> Create Campaign
                </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Left Col: Campaigns List */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden">
                        <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
                            <h3 className="font-semibold text-white">Recent Campaigns</h3>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">View All</Button>
                        </div>
                        <div className="divide-y divide-white/5">
                            {CAMPAIGNS.map((campaign, i) => (
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    key={campaign.id}
                                    className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                                >
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="font-medium text-white">{campaign.name}</h4>
                                            <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${campaign.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                                    campaign.status === 'Draft' ? 'bg-white/10 text-muted-foreground border border-white/20' :
                                                        'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                                                }`}>{campaign.status}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1"><MessageSquareShare className="w-3 h-3" /> {campaign.type}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="flex flex-col items-center">
                                            <span className="text-xs text-muted-foreground">Sent</span>
                                            <span className="font-medium text-white">{campaign.sent}</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <span className="text-xs text-muted-foreground">Opened</span>
                                            <span className="font-medium text-emerald-400">{campaign.opened}</span>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <span className="text-xs text-muted-foreground">Clicked</span>
                                            <span className="font-medium text-primary">{campaign.clicked}</span>
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Col: Sequence Builder Preview */}
                <div className="flex flex-col gap-4">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl flex flex-col h-full relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
                            <MessageSquareShare className="w-32 h-32" />
                        </div>
                        <h3 className="font-semibold text-white mb-6 flex items-center gap-2">
                            <Settings2 className="w-4 h-4 text-primary" /> Active Workflow
                        </h3>

                        <div className="flex-1 relative">
                            <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary via-secondary to-transparent" />

                            <div className="flex flex-col gap-6 relative">
                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_10px_rgba(37,99,235,0.5)]">
                                        <Users className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3">
                                        <p className="text-xs text-muted-foreground mb-1">Trigger</p>
                                        <p className="text-sm font-medium text-white">Lead added to "Hot"</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-background border-2 border-secondary flex items-center justify-center z-10 shadow-[0_0_10px_rgba(168,85,247,0.5)]">
                                        <Clock className="w-4 h-4 text-secondary" />
                                    </div>
                                    <div className="flex-1 bg-white/5 border border-white/10 rounded-lg p-3">
                                        <p className="text-xs text-muted-foreground mb-1">Delay</p>
                                        <p className="text-sm font-medium text-white">Wait 15 minutes</p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(37,99,235,0.8)]">
                                        <MessageSquareShare className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="flex-1 bg-primary/20 border border-primary/30 rounded-lg p-3">
                                        <p className="text-xs text-primary mb-1">Action: WhatsApp</p>
                                        <p className="text-sm font-medium text-white">Send "Welcome & Intro"</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Button variant="outline" className="w-full mt-6 border-white/20 bg-white/5 hover:bg-white/10">
                            Edit Workflow
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
