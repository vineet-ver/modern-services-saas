"use client";

import * as React from "react";
import {
    BrainCircuit,
    LayoutDashboard,
    Users,
    MessageSquareShare,
    FileText,
    LineChart,
    Megaphone,
    Settings2,
    BotMessageSquare,
    Search,
    Bell,
} from "lucide-react";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    useSidebar,
} from "@/components/ui/sidebar";

const NAV_ITEMS = [
    { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
    { name: "Smart CRM", icon: Users, href: "/dashboard/crm" },
    { name: "Communications", icon: MessageSquareShare, href: "/dashboard/communications" },
    { name: "Invoices", icon: FileText, href: "/dashboard/invoices" },
    { name: "Financials", icon: LineChart, href: "/dashboard/financials" },
    { name: "Marketing", icon: Megaphone, href: "/dashboard/marketing" },
    { name: "AI Chatbots", icon: BotMessageSquare, href: "/dashboard/chatbots" },
];

export function AppSidebar() {
    return (
        <Sidebar className="border-r border-white/10 bg-background/40 backdrop-blur-xl">
            <SidebarHeader className="p-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20 ring-1 ring-primary shadow-[0_0_15px_rgba(37,99,235,0.5)]">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                </div>
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                    Nivetix AI
                </span>
            </SidebarHeader>
            <SidebarContent className="px-3 py-4">
                <SidebarMenu>
                    <div className="mb-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Main Menu
                    </div>
                    {NAV_ITEMS.map((item) => (
                        <SidebarMenuItem key={item.name}>
                            <SidebarMenuButton asChild tooltip={item.name} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-white/5 hover:text-white group">
                                <a href={item.href}>
                                    <item.icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                    <span>{item.name}</span>
                                </a>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>

                <SidebarMenu className="mt-8">
                    <div className="mb-2 px-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        System
                    </div>
                    <SidebarMenuItem>
                        <SidebarMenuButton asChild tooltip="Settings" className="flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-white/5 hover:text-white group">
                            <a href="/dashboard/settings">
                                <Settings2 className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                <span>Settings</span>
                            </a>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3 ring-1 ring-white/10">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-xs ring-2 ring-background">
                        E
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium leading-none">Elite Founder</span>
                        <span className="text-xs text-muted-foreground mt-1">Pro Plan</span>
                    </div>
                </div>
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
