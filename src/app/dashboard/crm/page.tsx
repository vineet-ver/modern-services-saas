"use client";

import { motion } from "framer-motion";
import { Plus, MoreHorizontal, Sparkles, Mail, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const KANBAN_DATA = [
    {
        title: "Inbound Leads",
        leads: [
            { id: 1, name: "Acme Corp", value: "$45,000", score: 87, tag: "Hot", time: "2h ago" },
            { id: 2, name: "Stark Industries", value: "$120,000", score: 62, tag: "Warm", time: "5h ago" },
        ],
    },
    {
        title: "Qualification",
        leads: [
            { id: 3, name: "Wayne Enterprises", value: "$85,000", score: 91, tag: "Hot", time: "1d ago" },
        ],
    },
    {
        title: "Proposal Sent",
        leads: [
            { id: 4, name: "LexCorp", value: "$210,000", score: 45, tag: "Cold", time: "3d ago" },
            { id: 5, name: "Oscorp", value: "$60,000", score: 78, tag: "Warm", time: "1w ago" },
        ],
    },
    {
        title: "Closed Won",
        leads: [
            { id: 6, name: "Daily Planet", value: "$25,000", score: 99, tag: "Won", time: "2w ago" },
        ],
    },
];

export default function SmartCRMPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            {/* Header & AI Insight */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Smart CRM</h1>
                    <p className="text-muted-foreground">Manage your deals with predictive AI scoring.</p>
                </div>
                <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium shadow-[0_0_15px_rgba(37,99,235,0.15)]">
                    <Sparkles className="w-4 h-4" />
                    <span>AI Insight: Wayne Enterprises is 91% likely to close today. Follow up now.</span>
                    <Button size="sm" className="ml-2 h-7 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs px-3">
                        Action
                    </Button>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="flex-1 overflow-x-auto pb-4">
                <div className="flex gap-6 min-w-max h-full">
                    {KANBAN_DATA.map((column, colIdx) => (
                        <div key={column.title} className="w-80 flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-white/90 flex items-center gap-2">
                                    {column.title} <span className="text-xs text-muted-foreground bg-white/10 px-2 py-0.5 rounded-full">{column.leads.length}</span>
                                </h3>
                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                                    <MoreHorizontal className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="flex flex-col gap-3 min-h-[200px] rounded-xl bg-white/5 p-3 border border-white/5 backdrop-blur-md">
                                {column.leads.map((lead, leadIdx) => (
                                    <motion.div
                                        key={lead.id}
                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        transition={{ delay: (colIdx * 0.1) + (leadIdx * 0.05), duration: 0.3 }}
                                        className="group bg-background/60 hover:bg-white/10 border border-white/10 p-4 rounded-lg cursor-grab active:cursor-grabbing backdrop-blur-xl transition-all shadow-lg hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex gap-3 items-center">
                                                <Avatar className="h-8 w-8 bg-gradient-to-br from-primary to-secondary p-[1px]">
                                                    <AvatarFallback className="bg-background text-xs font-bold">{lead.name.substring(0, 2)}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <h4 className="font-medium text-sm text-white">{lead.name}</h4>
                                                    <p className="text-xs text-muted-foreground">{lead.time}</p>
                                                </div>
                                            </div>
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${lead.tag === "Hot" ? "bg-orange-500/20 text-orange-400 border border-orange-500/30" :
                                                    lead.tag === "Warm" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" :
                                                        lead.tag === "Won" ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" :
                                                            "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                                                }`}>
                                                {lead.tag}
                                            </span>
                                        </div>

                                        <div className="flex justify-between items-end mt-4 pt-4 border-t border-white/5">
                                            <div className="font-bold text-white tracking-tight">{lead.value}</div>
                                            <div className="flex flex-col items-end gap-1">
                                                <span className="text-[10px] text-muted-foreground uppercase">AI Score</span>
                                                <div className={`flex items-center gap-1 text-sm font-bold ${lead.score >= 80 ? 'text-primary' : 'text-muted-foreground'}`}>
                                                    <Sparkles className="w-3 h-3" />
                                                    {lead.score}/100
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover actions */}
                                        <div className="hidden group-hover:flex items-center gap-1 mt-3 pt-3 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-sm text-muted-foreground hover:text-white hover:bg-white/10"><Mail className="w-3.5 h-3.5" /></Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-sm text-muted-foreground hover:text-white hover:bg-white/10"><Phone className="w-3.5 h-3.5" /></Button>
                                            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-sm text-muted-foreground hover:text-white hover:bg-white/10"><Calendar className="w-3.5 h-3.5" /></Button>
                                        </div>
                                    </motion.div>
                                ))}

                                <Button variant="ghost" className="w-full text-xs text-muted-foreground hover:text-white border border-dashed border-white/10 hover:border-white/30 h-10 mt-1">
                                    <Plus className="w-4 h-4 mr-2" /> Add Deal
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
