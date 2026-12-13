import { cn } from "cn";
import { memo, useState } from "react";
import { StatusPill } from "~/components/brand";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "~/components/ui/tooltip";
import { EXPENSE_BREAKDOWN_ITEMS } from "~/lib/chart-data";
import { type CurrencyCode, formatMoney } from "~/lib/finly-data";

const TICK_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

const TONE_COLOR_CLASS: Record<(typeof EXPENSE_BREAKDOWN_ITEMS)[number]["tone"], string> = {
	"sage-solid": "bg-[var(--chart-category-1)]",
	"sage-soft": "bg-[var(--chart-category-2)]",
	"slate-solid": "bg-[var(--chart-category-3)]",
	"slate-soft": "bg-[var(--chart-category-4)]",
};

const TONE_CSS_VAR: Record<(typeof EXPENSE_BREAKDOWN_ITEMS)[number]["tone"], string> = {
	"sage-solid": "var(--chart-category-1)",
	"sage-soft": "var(--chart-category-2)",
	"slate-solid": "var(--chart-category-3)",
	"slate-soft": "var(--chart-category-4)",
};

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
	const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

	return (
		<TooltipProvider delay={50}>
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

				{/* Proportional 4-Segment Capsule Strip (interactive tooltip + hover focus) */}
				<div className="flex h-3.5 w-full items-center gap-1">
					{EXPENSE_BREAKDOWN_ITEMS.map((item) => {
						const isActive = hoveredCategory === item.label;
						const isDimmed = hoveredCategory !== null && !isActive;
						return (
							<Tooltip key={item.label}>
								<TooltipTrigger
									render={
										<button
											type="button"
											aria-label={`${item.label}: ${formatMoney(item.amount, currency, { decimals: 0 })} (${item.percent}%)`}
											onMouseEnter={() => setHoveredCategory(item.label)}
											onMouseLeave={() => setHoveredCategory(null)}
											onFocus={() => setHoveredCategory(item.label)}
											onBlur={() => setHoveredCategory(null)}
											style={{ width: `${item.percent}%` }}
											className={cn(
												"h-full cursor-pointer rounded-[5px] transition-[transform,opacity,filter,box-shadow] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
												TONE_COLOR_CLASS[item.tone],
												isActive &&
													"scale-y-[1.28] brightness-105 shadow-[0_0_0_1px_rgba(255,255,255,0.28)]",
												isDimmed && "opacity-35",
											)}
										/>
									}
								/>
								<TooltipContent
									side="top"
									sideOffset={8}
									className="rounded-[18px] px-3 py-2 whitespace-nowrap"
								>
									<span
										className="size-2 shrink-0 rounded-full"
										style={{ backgroundColor: TONE_CSS_VAR[item.tone] }}
									/>
									<span className="font-semibold text-foreground">{item.label}</span>
									<span className="text-muted-foreground">·</span>
									<span className="font-semibold text-foreground tabular-nums">
										{formatMoney(item.amount, currency, { decimals: 0 })}
									</span>
									<span className="font-semibold text-brand-link tabular-nums">
										({item.percent}%)
									</span>
								</TooltipContent>
							</Tooltip>
						);
					})}
				</div>

				{/* 4 Category Rows with 12-Capsule Intensity Ticks */}
				<div className="flex flex-col gap-3">
					{EXPENSE_BREAKDOWN_ITEMS.map((item) => {
						const tickColor = TONE_COLOR_CLASS[item.tone];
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
		</TooltipProvider>
	);
});
