import { cn } from "cn";

const SKELETON_BARS = [
	{ id: "jan", pct: 48 },
	{ id: "feb", pct: 74 },
	{ id: "mar", pct: 58 },
	{ id: "apr", pct: 86 },
	{ id: "may", pct: 68 },
	{ id: "jun", pct: 92 },
	{ id: "jul", pct: 64 },
	{ id: "aug", pct: 80 },
	{ id: "sep", pct: 76 },
	{ id: "oct", pct: 96 },
	{ id: "nov", pct: 84 },
	{ id: "dec", pct: 72 },
];

export function CashflowChartSkeleton({
	title = "Cashflow Overview",
	subtitle = "12-month cashflow",
	compact = false,
	className,
}: {
	title?: string;
	subtitle?: string;
	compact?: boolean;
	className?: string;
}) {
	const plotHeightClass = compact ? "h-[200px]" : "h-[278px]";

	return (
		<div
			className={cn(
				"glass-surface glass-rim relative z-[1] flex flex-col justify-between gap-3.5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
				className,
			)}
		>
			<div className="flex flex-col gap-1.5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h2 className="type-h3 text-foreground">{title}</h2>
					<div className="glass-subtle inline-flex h-8 w-[196px] items-center rounded-full border border-[var(--border-subtle)] p-1" />
				</div>
				<div className="flex flex-wrap items-center justify-between gap-3">
					<p className="type-body-sm text-muted-foreground">{subtitle}</p>
					<div className="flex items-center gap-3.5 text-xs font-medium text-muted-foreground">
						<span className="inline-flex items-center gap-1.5">
							<span className="size-2 rounded-[2.5px] bg-[var(--chart-income)]" />
							Income
						</span>
						<span className="inline-flex items-center gap-1.5">
							<span className="size-2 rounded-[2.5px] bg-[var(--chart-expense)]" />
							Expenses
						</span>
					</div>
				</div>
			</div>

			<div
				role="status"
				aria-busy="true"
				aria-label="Loading cashflow chart"
				className={cn("grid grid-cols-12 items-end gap-2 px-4 pt-4 pb-6", plotHeightClass)}
			>
				{SKELETON_BARS.map((bar) => (
					<div key={bar.id} className="flex h-full flex-col items-center justify-center gap-1.5">
						<div
							className="w-full max-w-[26px] rounded-[8px] bg-[var(--chart-income)]/25"
							style={{ height: `${Math.round(bar.pct * 0.45)}%` }}
						/>
						<div
							className="w-full max-w-[26px] rounded-[8px] bg-[var(--chart-expense)]/20"
							style={{ height: `${Math.round((100 - bar.pct * 0.45) * 0.35)}%` }}
						/>
					</div>
				))}
			</div>
		</div>
	);
}
