"use client";

import { motion } from "framer-motion";
import { Download, FileText, MoreHorizontal, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

const INVOICES = [
    { id: "INV-2026-001", client: "Wayne Enterprises", date: "Oct 24, 2026", amount: "$12,450.00", status: "Paid" },
    { id: "INV-2026-002", client: "Stark Industries", date: "Oct 26, 2026", amount: "$8,200.00", status: "Pending" },
    { id: "INV-2026-003", client: "Acme Corp", date: "Oct 28, 2026", amount: "$4,150.00", status: "Overdue" },
    { id: "INV-2026-004", client: "LexCorp", date: "Nov 01, 2026", amount: "$21,000.00", status: "Paid" },
];

export default function InvoicesPage() {
    return (
        <div className="flex flex-col h-full gap-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Invoices & Payments</h1>
                    <p className="text-muted-foreground">Manage billing, subscriptions, and revenue collection.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" className="rounded-full border-white/20 bg-white/5 hover:bg-white/10 gap-2">
                        <Download className="w-4 h-4" /> Export
                    </Button>
                    <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                        <Plus className="w-4 h-4" /> Create Invoice
                    </Button>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid md:grid-cols-3 gap-6">
                {[
                    { label: "Total Collected", val: "$184,200.00" },
                    { label: "Pending Output", val: "$42,500.00" },
                    { label: "Overdue", val: "$4,150.00", alert: true }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`rounded-xl border ${stat.alert ? 'border-orange-500/30 bg-orange-500/5' : 'border-white/10 bg-white/5'} p-6 backdrop-blur-xl relative overflow-hidden`}
                    >
                        {stat.alert && <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500/20 blur-3xl rounded-full" />}
                        <p className="text-sm font-medium text-muted-foreground mb-1">{stat.label}</p>
                        <h3 className={`text-3xl font-bold ${stat.alert ? 'text-orange-400' : 'text-white'}`}>{stat.val}</h3>
                    </motion.div>
                ))}
            </div>

            {/* Invoice Table */}
            <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl overflow-hidden flex-1">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-black/20">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search invoices..."
                            className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all w-64 block"
                        />
                    </div>
                    <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-white">Filter</Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-muted-foreground uppercase bg-white/5">
                            <tr>
                                <th className="px-6 py-4 font-medium">Invoice ID</th>
                                <th className="px-6 py-4 font-medium">Client</th>
                                <th className="px-6 py-4 font-medium">Issue Date</th>
                                <th className="px-6 py-4 font-medium">Amount</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {INVOICES.map((inv, i) => (
                                <motion.tr
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={inv.id}
                                    className="hover:bg-white/5 transition-colors group"
                                >
                                    <td className="px-6 py-4 font-medium text-white flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-muted-foreground" /> {inv.id}
                                    </td>
                                    <td className="px-6 py-4 text-white/90">{inv.client}</td>
                                    <td className="px-6 py-4 text-muted-foreground">{inv.date}</td>
                                    <td className="px-6 py-4 font-medium text-white">{inv.amount}</td>
                                    <td className="px-6 py-4">
                                        <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${inv.status === 'Paid' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                                inv.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                                                    'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                                            }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </td>
                                </motion.tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
