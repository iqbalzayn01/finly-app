import { cn } from "cn";
import { memo } from "react";
import { StatusPill } from "~/components/brand";
import { type CurrencyCode, EXPENSE_BREAKDOWN_ITEMS, formatMoney } from "~/lib/finly-data";

const TICK_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const ExpenseBreakdownCard = memo(function ExpenseBreakdownCard({
	currency = "USD",
	totalSpend = 6420,
	deltaLabel = "-4.8%",
	periodCaption = "Nov total",
	className,
}: {
	currency?: CurrencyCode;
	totalSpend?: number;
	deltaLabel?: string;
	periodCaption?: string;
	className?: string;
}) {
	return (
		<div
			className={cn(
				"glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
				className,
			)}
		>
			{/* Header */}
			<div className="flex items-start justify-between gap-3 border-b border-dashed border-[var(--border-subtle)] pb-3.5">
				<div>
					<h2 className="type-h3 text-foreground">Expense Breakdown</h2>
					<div className="mt-1 flex items-baseline gap-2">
						<span className="type-kpi-card text-foreground">
							{formatMoney(totalSpend, currency)}
						</span>
						<span className="type-body-sm text-muted-foreground">{periodCaption}</span>
					</div>
				</div>
				<StatusPill tone="neutral">{deltaLabel}</StatusPill>
			</div>

			{/* Proportional 4-Segment Capsule Strip */}
			<div className="flex h-3.5 w-full gap-1.5 overflow-hidden">
				<div
					className="h-full rounded-full bg-[var(--chart-category-1)]"
					style={{ width: "42%" }}
				/>
				<div
					className="h-full rounded-full bg-[var(--chart-category-2)]"
					style={{ width: "26%" }}
				/>
				<div
					className="h-full rounded-full bg-[var(--chart-category-3)]"
					style={{ width: "19%" }}
				/>
				<div
					className="h-full rounded-full bg-[var(--chart-category-4)]"
					style={{ width: "13%" }}
				/>
			</div>

			{/* 4 Category Rows with 12-Capsule Intensity Ticks */}
			<div className="flex flex-col gap-3">
				{EXPENSE_BREAKDOWN_ITEMS.map((item) => {
					const tickColor =
						item.tone === "sage-solid"
							? "bg-[var(--chart-category-1)]"
							: item.tone === "sage-soft"
								? "bg-[var(--chart-category-2)]"
								: item.tone === "slate-solid"
									? "bg-[var(--chart-category-3)]"
									: "bg-[var(--chart-category-4)]";
					return (
						<div key={item.label} className="flex flex-col gap-1.5">
							<div className="flex items-center justify-between gap-2 text-xs">
								<span className="font-medium text-foreground">{item.label}</span>
								<span className="font-semibold text-muted-foreground tabular-nums">
									{formatMoney(item.amount, currency, { decimals: 0 })} · {item.percent}%
								</span>
							</div>
							<div className="grid grid-cols-12 gap-1">
								{TICK_SLOTS.map((slot) => (
									<span
										key={`${item.label}-tick-${slot}`}
										className={cn(
											"h-2.5 rounded-full transition-colors",
											slot <= item.filledTicks ? tickColor : "bg-glass-subtle",
										)}
									/>
								))}
							</div>
						</div>
					);
				})}
			</div>

			{/* Footer Legend */}
			<div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-[11px] text-muted-foreground">
				<span>4 categories · Nov 2026</span>
				<div className="flex items-center gap-1.5">
					<span>Less</span>
					<span className="size-2.5 rounded-full bg-[var(--chart-category-4)]" />
					<span className="size-2.5 rounded-full bg-[var(--chart-category-3)]" />
					<span className="size-2.5 rounded-full bg-[var(--chart-category-2)]" />
					<span className="size-2.5 rounded-full bg-[var(--chart-category-1)]" />
					<span>More</span>
				</div>
			</div>
		</div>
	);
});
