type StatCardProps = {
    value: string;
    label: string;
};

export function StatCard({ value, label }: StatCardProps) {
    return (
        <div className="h-full border border-outline-variant bg-white p-6 transition-colors hover:border-primary sm:p-8 lg:p-10">
            <span className="mb-3 block text-4xl font-black text-primary sm:text-5xl">{value}</span>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-on-surface-variant sm:text-xs">
                {label}
            </span>
        </div>
    );
}
