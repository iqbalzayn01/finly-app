import { cn } from "cn";
import { type ComponentProps, memo, useCallback, useMemo, useState } from "react";
import { Label, Pie, PieChart, type PieSectorShapeProps, Sector } from "recharts";
import { StatusPill } from "~/components/brand";
import { type ChartConfig, ChartContainer, ChartTooltip } from "~/components/ui/chart";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "~/components/ui/tooltip";
import { REPORT_ALLOCATION_ITEMS } from "~/lib/chart-data";
import { type CurrencyCode, formatMoney } from "~/lib/finly-data";

const DONUT_KEYS = ["housingOps", "softwareTools", "savingsBuffer", "contractors"] as const;

interface AllocationDatum {
	id: (typeof DONUT_KEYS)[number];
	label: string;
	amount: number;
	percent: number;
	tone: string;
	fill: string;
}

const ALLOCATION_DATA: AllocationDatum[] = REPORT_ALLOCATION_ITEMS.map((item, idx) => ({
	id: DONUT_KEYS[idx] ?? "housingOps",
	label: item.label,
	amount: item.amount,
	percent: item.percent,
	tone: item.tone,
	fill: `var(--color-${DONUT_KEYS[idx] ?? "housingOps"})`,
}));

const ALLOCATION_CHART_CONFIG = {
	amount: {
		label: "Allocation",
	},
	housingOps: {
		label: "Housing / Ops",
		color: "var(--chart-category-1)",
	},
	softwareTools: {
		label: "Software & Tools",
		color: "var(--chart-category-2)",
	},
	savingsBuffer: {
		label: "Savings Buffer",
		color: "var(--chart-category-3)",
	},
	contractors: {
		label: "Contractors",
		color: "var(--chart-category-4)",
	},
} satisfies ChartConfig;

const TOTAL_ALLOCATED = REPORT_ALLOCATION_ITEMS.reduce((sum, item) => sum + item.amount, 0);
const INITIAL_DONUT_DIM = { width: 216, height: 216 };
const TOOLTIP_WRAPPER_STYLE = { zIndex: 60, pointerEvents: "none" as const, outline: "none" };

function AllocationGlassTooltip({
	active,
	payload,
	currency,
}: {
	active?: boolean;
	payload?: ReadonlyArray<{ payload?: AllocationDatum }>;
	currency: CurrencyCode;
}) {
	if (!active || !payload?.length) return null;
	const item = payload[0]?.payload;
	if (!item) return null;

	return (
		<div className="glass-popover glass-rim min-w-[196px] rounded-[16px] px-4 py-3 text-xs shadow-[var(--shadow-drawer)]">
			<div className="flex items-center justify-between gap-3">
				<span className="inline-flex items-center gap-2 text-[13px] font-semibold text-foreground">
					<span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.tone }} />
					{item.label}
				</span>
				<span className="text-[13px] font-semibold text-primary tabular-nums">{item.percent}%</span>
			</div>
			<div className="mt-1.5 flex items-center justify-between gap-4">
				<span className="text-xs text-muted-foreground">Q4 Spend</span>
				<span className="text-[13px] font-semibold text-foreground tabular-nums">
					{formatMoney(item.amount, currency, { decimals: 0 })}
				</span>
			</div>
		</div>
	);
}

export const ExpenseAllocationDonut = memo(function ExpenseAllocationDonut({
	currency = "USD",
}: {
	currency?: CurrencyCode;
}) {
	const [activeIndex, setActiveIndex] = useState<number | null>(null);
	const activeItem = activeIndex !== null ? ALLOCATION_DATA[activeIndex] : null;

	const renderDonutSector = useCallback(
		(props: PieSectorShapeProps, index: number) => {
			const isSelected = activeIndex === index;
			const isDimmed = activeIndex !== null && activeIndex !== index;
			const baseOuter = Number(props.outerRadius ?? 88);
			const outerRadius = isSelected ? baseOuter + 3 : baseOuter;
			const fillOpacity = isDimmed ? 0.32 : 1;

			return (
				<Sector
					cx={props.cx}
					cy={props.cy}
					innerRadius={props.innerRadius}
					outerRadius={outerRadius}
					startAngle={props.startAngle}
					endAngle={props.endAngle}
					cornerRadius={props.cornerRadius}
					fill={props.fill}
					fillOpacity={fillOpacity}
					className="cursor-pointer transition-[opacity] duration-150"
				/>
			);
		},
		[activeIndex],
	);

	const centerDisplay = useMemo(() => {
		if (activeItem) {
			return {
				value: formatMoney(activeItem.amount, currency, { compact: true }),
				caption: activeItem.label,
			};
		}
		return {
			value: formatMoney(TOTAL_ALLOCATED, currency, { compact: true }),
			caption: "Total Spend",
		};
	}, [activeItem, currency]);

	const renderCenterLabel = useCallback(
		({ viewBox }: ComponentProps<typeof Label>) => {
			if (
				!viewBox ||
				!("cx" in viewBox) ||
				typeof viewBox.cx !== "number" ||
				typeof viewBox.cy !== "number"
			) {
				return <g />;
			}
			return (
				<text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
					<tspan
						x={viewBox.cx}
						y={viewBox.cy - 6}
						className="fill-foreground font-heading text-[24px] font-semibold tracking-tight tabular-nums"
					>
						{centerDisplay.value}
					</tspan>
					<tspan
						x={viewBox.cx}
						y={viewBox.cy + 16}
						className="fill-muted-foreground text-xs font-medium"
					>
						{centerDisplay.caption}
					</tspan>
				</text>
			);
		},
		[centerDisplay],
	);

	const renderTooltipContent = useCallback(
		(props: { active?: boolean; payload?: ReadonlyArray<{ payload?: AllocationDatum }> }) => (
			<AllocationGlassTooltip active={props.active} payload={props.payload} currency={currency} />
		),
		[currency],
	);

	return (
		<TooltipProvider delay={80}>
			<div className="glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
				<div className="flex items-center justify-between">
					<h3 className="type-h3 text-foreground">Expense Allocation</h3>
					<StatusPill tone="neutral">Q4 2026</StatusPill>
				</div>

				<div className="flex flex-col items-center gap-6 sm:flex-row">
					<ChartContainer
						config={ALLOCATION_CHART_CONFIG}
						initialDimension={INITIAL_DONUT_DIM}
						className="aspect-square size-[188px] shrink-0 xl:size-[216px]"
					>
						<PieChart onMouseLeave={() => setActiveIndex(null)}>
							<ChartTooltip
								cursor={false}
								wrapperStyle={TOOLTIP_WRAPPER_STYLE}
								content={renderTooltipContent}
							/>
							<Pie
								data={ALLOCATION_DATA}
								dataKey="amount"
								nameKey="id"
								innerRadius="67%"
								outerRadius="90%"
								startAngle={90}
								endAngle={-270}
								paddingAngle={3}
								cornerRadius={6}
								stroke="none"
								isAnimationActive={false}
								shape={renderDonutSector}
								onMouseEnter={(_, idx) => setActiveIndex(idx)}
								onMouseLeave={() => setActiveIndex(null)}
							>
								<Label content={renderCenterLabel} />
							</Pie>
						</PieChart>
					</ChartContainer>

					<div className="flex w-full min-w-[180px] flex-1 flex-col gap-3">
						{ALLOCATION_DATA.map((item, idx) => {
							const isHovered = activeIndex === idx;
							const isDimmed = activeIndex !== null && activeIndex !== idx;
							return (
								<Tooltip key={item.id}>
									<TooltipTrigger
										render={
											<button
												type="button"
												onMouseEnter={() => setActiveIndex(idx)}
												onMouseLeave={() => setActiveIndex(null)}
												onFocus={() => setActiveIndex(idx)}
												onBlur={() => setActiveIndex(null)}
												className={cn(
													"glass-subtle flex h-[46px] w-full items-center justify-between gap-2 rounded-[14px] border px-3.5 text-left transition-all duration-150",
													isHovered
														? "border-[var(--border-input-hover)] bg-brand-tint"
														: "border-[var(--border-subtle)] hover:bg-glass-elevated",
													isDimmed && "opacity-65",
												)}
											/>
										}
									>
										<span
											className={cn(
												"flex items-center gap-2 text-xs text-foreground",
												isHovered ? "text-[13px] font-semibold" : "font-medium",
											)}
										>
											<span
												className={cn(
													"shrink-0 rounded-full transition-all duration-150",
													isHovered ? "size-[9px]" : "size-2",
												)}
												style={{ backgroundColor: item.tone }}
											/>
											{item.label}
										</span>
										<span className="text-xs font-semibold text-foreground tabular-nums">
											{formatMoney(item.amount, currency, { compact: true })} · {item.percent}%
										</span>
									</TooltipTrigger>
									<TooltipContent side="top" sideOffset={6} className="rounded-[16px] px-3 py-2">
										<span
											className="size-2 shrink-0 rounded-full"
											style={{ backgroundColor: item.tone }}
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
				</div>

				<div className="glass-subtle rounded-[20px] px-3.5 py-3 text-xs text-muted-foreground">
					Operations and tools are 68% of spend. Savings buffer is on track.
				</div>
			</div>
		</TooltipProvider>
	);
});
