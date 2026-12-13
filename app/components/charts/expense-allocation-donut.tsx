import { cn } from "cn";
import { type ComponentProps, memo, useCallback, useMemo, useState } from "react";
import { Label, Pie, PieChart, type PieSectorShapeProps, Sector } from "recharts";
import { StatusPill } from "~/components/brand";
import { type ChartConfig, ChartContainer, ChartTooltip } from "~/components/ui/chart";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "~/components/ui/tooltip";
import { REPORT_ALLOCATION_ITEMS } from "~/lib/chart-data";
import { type CurrencyCode, formatMoney } from "~/lib/finly-data";

const DONUT_KEYS = ["housingOps", "softwareTools", "taxReserve", "contractors"] as const;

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
	taxReserve: {
		label: "Tax Reserve",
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
		<div className="glass-popover glass-rim min-w-[180px] rounded-[20px] px-3.5 py-2.5 text-xs shadow-[var(--shadow-drawer)]">
			<div className="flex items-center justify-between gap-3">
				<span className="inline-flex items-center gap-1.5 font-heading font-semibold text-foreground">
					<span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: item.tone }} />
					{item.label}
				</span>
				<span className="font-semibold text-brand-link tabular-nums">{item.percent}%</span>
			</div>
			<div className="mt-1 flex items-center justify-between gap-4 text-muted-foreground">
				<span>Q4 Spend</span>
				<span className="font-semibold text-foreground tabular-nums">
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
			const isSelected = activeIndex === index || (activeIndex === null && props.isActive);
			const isDimmed = activeIndex !== null && activeIndex !== index;
			const baseOuter = Number(props.outerRadius ?? 88);
			const outerRadius = isSelected ? baseOuter + 5 : baseOuter;
			const fillOpacity = isSelected ? 1 : isDimmed ? 0.35 : 0.9;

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
					className="cursor-pointer transition-[opacity] duration-200"
				/>
			);
		},
		[activeIndex],
	);

	const centerDisplay = useMemo(() => {
		if (activeItem) {
			return {
				value: formatMoney(activeItem.amount, currency, { compact: true }),
				caption: `${activeItem.percent}% · ${activeItem.label}`,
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
						className="fill-foreground font-heading text-[26px] font-bold tracking-tight"
					>
						{centerDisplay.value}
					</tspan>
					<tspan
						x={viewBox.cx}
						y={viewBox.cy + 16}
						className="fill-muted-foreground text-[11px] font-medium"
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
								innerRadius="66%"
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
													"glass-subtle flex h-[46px] w-full items-center justify-between gap-2 rounded-[14px] border px-3.5 text-left text-xs transition-all duration-150",
													isHovered
														? "border-primary/40 bg-glass-elevated scale-[1.01]"
														: "border-[var(--border-subtle)] hover:bg-glass-elevated",
													isDimmed && "opacity-60",
												)}
											/>
										}
									>
										<span className="flex items-center gap-2 font-medium text-foreground">
											<span
												className="size-2 shrink-0 rounded-full transition-transform duration-150"
												style={{
													backgroundColor: item.tone,
													transform: isHovered ? "scale(1.3)" : undefined,
												}}
											/>
											{item.label}
										</span>
										<span className="font-semibold text-foreground tabular-nums">
											{formatMoney(item.amount, currency, { compact: true })} · {item.percent}%
										</span>
									</TooltipTrigger>
									<TooltipContent side="top" sideOffset={6} className="rounded-[18px] px-3 py-2">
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
					Operations and tools are 68% of spend. Tax reserve is on track.
				</div>
			</div>
		</TooltipProvider>
	);
});
