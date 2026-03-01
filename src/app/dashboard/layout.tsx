import { AppSidebar } from "@/components/shared/app-sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CommandPalette } from "@/components/shared/command-palette";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full bg-background selection:bg-primary/30 relative overflow-hidden">
                {/* Ambient background glows */}
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 blur-[120px] rounded-full pointer-events-none" />

                <AppSidebar />

                <main className="flex-1 flex flex-col min-w-0 relative z-10">
                    <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-white/10 bg-background/50 px-6 backdrop-blur-xl">
                        <div className="flex items-center gap-4">
                            <SidebarTrigger className="-ml-2 text-muted-foreground hover:text-white" />
                            <div className="h-4 w-px bg-white/20" />
                            <div className="flex items-center gap-2 px-2 py-1.5 bg-white/5 border border-white/10 rounded-md ring-1 ring-transparent focus-within:ring-primary/50 focus-within:border-primary/50 transition-all text-sm text-muted-foreground hover:bg-white/10 cursor-text w-64">
                                <Search className="h-4 w-4" />
                                <span className="opacity-50">Search (Cmd+K)...</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-white rounded-full">
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
                            </Button>
                            <Button variant="outline" className="border-primary/50 bg-primary/10 text-primary hover:bg-primary/20 hover:text-white transition-colors gap-2 rounded-full px-4">
                                <Zap className="h-4 w-4 fill-primary/20" />
                                <span>Upgrade to Enterprise</span>
                            </Button>
                        </div>
                    </header>
                    <div className="flex-1 p-6 lg:p-10 overflow-auto">
                        {children}
                    </div>
                </main>
                <CommandPalette />
            </div>
        </SidebarProvider>
    );
}
