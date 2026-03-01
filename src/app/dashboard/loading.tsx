import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardLoading() {
    return (
        <div className="flex flex-col gap-8 w-full">
            <div className="space-y-2">
                <Skeleton className="h-8 w-[250px] bg-white/10" />
                <Skeleton className="h-4 w-[200px] bg-white/5" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-xl border border-white/10 bg-white/5 p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <Skeleton className="h-4 w-20 bg-white/10" />
                            <Skeleton className="h-8 w-8 rounded-md bg-white/5" />
                        </div>
                        <Skeleton className="h-8 w-32 bg-white/10" />
                        <Skeleton className="h-3 w-24 bg-white/5" />
                    </div>
                ))}
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
                <Skeleton className="lg:col-span-2 min-h-[400px] rounded-xl border border-white/10 bg-white/5" />
                <Skeleton className="min-h-[400px] rounded-xl border border-white/10 bg-white/5" />
            </div>
        </div>
    );
}
