export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back, Elite Founder</h1>
                <p className="text-muted-foreground">Here is what is happening with your business today.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl hover:bg-white/10 transition-all cursor-pointer group">
                        <h3 className="text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors">Metric {i + 1}</h3>
                        <div className="mt-2 text-3xl font-bold text-white">$12,345</div>
                        <p className="text-xs text-primary mt-1">+20% from last month</p>
                    </div>
                ))}
            </div>
            <div className="min-h-[400px] rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl flex items-center justify-center">
                <p className="text-muted-foreground">Financial overview chart will go here...</p>
            </div>
        </div>
    );
}
