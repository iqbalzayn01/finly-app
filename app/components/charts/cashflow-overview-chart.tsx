import { cn } from "cn";
import { createContext, memo, useCallback, useContext, useId, useMemo, useState } from "react";
import { Bar, BarChart, CartesianGrid, ReferenceLine, XAxis, YAxis } from "recharts";
import { type ChartConfig, ChartContainer, ChartTooltip } from "~/components/ui/chart";
import {
	CAPSULE_SERIES,
	type CapsuleTimeframeSeries,
	type CashflowBarPoint,
	type CashflowTimeframe,
} from "~/lib/chart-data";
import { type CurrencyCode, formatMoney } from "~/lib/finly-data";

const TIMEFRAME_SLICES: Record<
	CashflowTimeframe,
	(data: CashflowBarPoint[]) => CashflowBarPoint[]
> = {
	"1W": (d) => d.slice(-7),
	"1M": (d) => d.slice(-4),
	"3M": (d) => d.slice(-3),
	"6M": (d) => d.slice(-6),
	"1Y": (d) => d,
};

const CASHFLOW_CHART_CONFIG = {
	income: {
		label: "Income",
		color: "var(--chart-income)",
	},
	negExpense: {
		label: "Expenses",
		color: "var(--chart-expense)",
	},
} satisfies ChartConfig;

interface CashflowChartDatum extends CashflowBarPoint {
	negExpense: number;
	net: number;
}

interface ChartPlotContextValue {
	activeLabel: string | null;
	hatchPatternId: string;
}

const ChartPlotContext = createContext<ChartPlotContextValue>({
	activeLabel: null,
	hatchPatternId: "",
});

function formatYAxisTick(value: number, currency: CurrencyCode): string {
	if (value === 0) return "$0";
	const absK = Math.abs(Math.round(value / 1000));
	const sym = currency === "EUR" ? "€" : currency === "GBP" ? "£" : currency === "IDR" ? "Rp" : "$";
	return `${value > 0 ? "+" : "-"}${sym}${absK}k`;
}

function CashflowVarianceGlassCard({
	point,
	currency,
}: {
	point: CashflowChartDatum;
	currency: CurrencyCode;
}) {
	return (
		<div className="glass-popover glass-rim min-w-[196px] rounded-[20px] px-3.5 py-2.5 text-xs shadow-[var(--shadow-drawer)]">
			<div className="flex items-center justify-between gap-3">
				<span className="font-heading font-semibold text-foreground">{point.fullLabel}</span>
				<span
					className={cn(
						"font-semibold tabular-nums",
						point.net >= 0 ? "text-positive-text" : "text-foreground",
					)}
				>
					{formatMoney(point.net, currency, { signed: true, decimals: 0 })} Net
				</span>
			</div>

			<div className="mt-1.5 flex items-center justify-between gap-4">
				<span className="inline-flex items-center gap-1.5 text-muted-foreground">
					<span className="size-2 shrink-0 rounded-full bg-[var(--chart-income)]" />
					Income
				</span>
				<span className="font-semibold text-positive-text tabular-nums">
					{formatMoney(point.income, currency, { signed: true, decimals: 0 })}
				</span>
			</div>

			<div className="mt-1 flex items-center justify-between gap-4">
				<span className="inline-flex items-center gap-1.5 text-muted-foreground">
					<span className="size-2 shrink-0 rounded-full bg-[var(--chart-expense)]" />
					Expenses
				</span>
				<span className="font-semibold text-foreground tabular-nums">
					{formatMoney(-point.expense, currency, { signed: true, decimals: 0 })}
				</span>
			</div>
		</div>
	);
}

function ActiveLaneBackground({
	x = 0,
	y = 0,
	width = 0,
	height = 0,
	payload,
}: {
	x?: number;
	y?: number;
	width?: number;
	height?: number;
	payload?: CashflowChartDatum;
}) {
	const { activeLabel } = useContext(ChartPlotContext);
	if (!payload || payload.label !== activeLabel || width <= 0 || height <= 0) {
		return <g />;
	}
	return (
		<rect
			x={x - 7}
			y={y + 2}
			width={width + 14}
			height={Math.max(0, height - 4)}
			rx={14}
			ry={14}
			fill="var(--bg-glass-subtle)"
			stroke="var(--border-subtle)"
			strokeWidth={1}
			pointerEvents="none"
		/>
	);
}

function IncomeBarShape({
	x = 0,
	y = 0,
	width = 0,
	height = 0,
	payload,
}: {
	x?: number;
	y?: number;
	width?: number;
	height?: number;
	payload?: CashflowChartDatum;
}) {
	const { activeLabel } = useContext(ChartPlotContext);
	const rawH = Math.abs(height);
	if (rawH < 1 || !payload) return <g />;
	const isActive = payload.label === activeLabel;
	const topY = height < 0 ? y + height : y;
	const adjH = Math.max(8, rawH - 3);
	return (
		<rect
			x={x}
			y={topY}
			width={width}
			height={adjH}
			rx={8}
			ry={8}
			fill="var(--chart-income)"
			fillOpacity={isActive ? 1 : 0.5}
			className="cursor-pointer transition-opacity duration-150"
		/>
	);
}

function ExpenseBarShape({
	x = 0,
	y = 0,
	width = 0,
	height = 0,
	payload,
}: {
	x?: number;
	y?: number;
	width?: number;
	height?: number;
	payload?: CashflowChartDatum;
}) {
	const { activeLabel, hatchPatternId } = useContext(ChartPlotContext);
	const rawH = Math.abs(height);
	if (rawH < 1 || !payload) return <g />;
	const isActive = payload.label === activeLabel;
	const topY = height < 0 ? y + height : y;
	const adjH = Math.max(8, rawH - 3);
	return (
		<rect
			x={x}
			y={topY + 3}
			width={width}
			height={adjH}
			rx={8}
			ry={8}
			fill={`url(#${hatchPatternId})`}
			fillOpacity={isActive ? 1 : 0.5}
			className="cursor-pointer transition-opacity duration-150"
		/>
	);
}

function CashflowXAxisTick({
	x = 0,
	y = 0,
	payload,
}: {
	x?: number | string;
	y?: number | string;
	payload?: { value?: string };
}) {
	const { activeLabel } = useContext(ChartPlotContext);
	const isActive = payload?.value === activeLabel;
	return (
		<text
			x={Number(x)}
			y={Number(y)}
			dy={10}
			textAnchor="middle"
			fontSize={11.5}
			fontWeight={isActive ? 700 : 500}
			fill={isActive ? "var(--brand-text-link)" : "var(--text-muted)"}
			className="select-none"
		>
			{payload?.value}
		</text>
	);
}

const TIMEFRAME_LIST: CashflowTimeframe[] = ["1W", "1M", "3M", "6M", "1Y"];
const BAR_CHART_MARGIN = { top: 8, right: 4, left: -12, bottom: 0 };
const TOOLTIP_WRAPPER_STYLE = { zIndex: 60, pointerEvents: "none" as const, outline: "none" };
const TOOLTIP_ESCAPE_VIEWBOX = { x: false, y: true };
const LANE_BACKGROUND = <ActiveLaneBackground />;
const X_AXIS_TICK = <CashflowXAxisTick />;
const INCOME_BAR_SHAPE = <IncomeBarShape />;
const EXPENSE_BAR_SHAPE = <ExpenseBarShape />;

export const CashflowCapsuleChart = memo(function CashflowCapsuleChart({
	title = "Cashflow Overview",
	subtitle = "12-month cashflow · Peak Oct 2026",
	data,
	seriesByTimeframe,
	usePresetSeries = false,
	defaultActiveLabel = "Oct",
	scaleMax = 20000,
	yTicks,
	currency = "USD",
	compact = false,
	className,
}: {
	title?: string;
	subtitle?: string;
	data: CashflowBarPoint[];
	seriesByTimeframe?: Record<CashflowTimeframe, CapsuleTimeframeSeries>;
	usePresetSeries?: boolean;
	defaultActiveLabel?: string;
	scaleMax?: number;
	yTicks?: [string, string, string, string, string];
	currency?: CurrencyCode;
	compact?: boolean;
	className?: string;
}) {
	const [timeframe, setTimeframe] = useState<CashflowTimeframe>("1Y");
	const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
	const hatchId = useId().replace(/:/g, "");
	const hatchPatternId = `finly-expense-hatch-${hatchId}`;

	const presetMap = seriesByTimeframe ?? (usePresetSeries ? CAPSULE_SERIES : undefined);

	const activeSeries = useMemo(() => {
		if (presetMap) {
			return presetMap[timeframe].data;
		}
		return TIMEFRAME_SLICES[timeframe](data);
	}, [presetMap, timeframe, data]);

	const activeSubtitle = presetMap ? presetMap[timeframe].subtitle : subtitle;
	const presetDefaultLabel = presetMap ? presetMap[timeframe].defaultLabel : defaultActiveLabel;

	const chartData = useMemo<CashflowChartDatum[]>(
		() =>
			activeSeries.map((pt) => ({
				...pt,
				negExpense: -pt.expense,
				net: pt.income - pt.expense,
			})),
		[activeSeries],
	);

	const fallbackLabel = useMemo(() => {
		if (chartData.some((d) => d.label === presetDefaultLabel)) {
			return presetDefaultLabel;
		}
		return chartData[chartData.length - 1]?.label ?? null;
	}, [chartData, presetDefaultLabel]);

	const activeLabel = hoveredLabel ?? fallbackLabel;

	const activeColumnIdx = useMemo(
		() => chartData.findIndex((d) => d.label === activeLabel),
		[chartData, activeLabel],
	);
	const restingPoint =
		!compact && hoveredLabel === null && activeColumnIdx >= 0 ? chartData[activeColumnIdx] : null;

	const restingPopoverStyle = useMemo(() => {
		if (activeColumnIdx < 0 || chartData.length === 0) return undefined;
		const n = chartData.length;
		const centerFraction = (activeColumnIdx + 0.5) / n;
		if (centerFraction >= 0.45) {
			const rightFraction = (n - activeColumnIdx - 0.5) / n;
			return {
				right: `min(calc(100% - 212px), calc(4px + (100% - 40px) * ${rightFraction.toFixed(4)} + 38px))`,
			};
		}
		return {
			left: `min(calc(100% - 210px), calc(36px + (100% - 40px) * ${centerFraction.toFixed(4)} + 38px))`,
		};
	}, [activeColumnIdx, chartData.length]);

	const yDomainTicks = useMemo(
		() => [-scaleMax, -scaleMax / 2, 0, scaleMax / 2, scaleMax],
		[scaleMax],
	);

	const plotContext = useMemo<ChartPlotContextValue>(
		() => ({ activeLabel, hatchPatternId }),
		[activeLabel, hatchPatternId],
	);

	const handleTimeframeChange = useCallback((tf: CashflowTimeframe) => {
		setTimeframe(tf);
		setHoveredLabel(null);
	}, []);

	const handleChartMouseMove = useCallback(
		(state: { isTooltipActive?: boolean; activeLabel?: string | number }) => {
			const next =
				state?.isTooltipActive && typeof state.activeLabel === "string" ? state.activeLabel : null;
			setHoveredLabel((prev) => (prev === next ? prev : next));
		},
		[],
	);

	const handleChartMouseLeave = useCallback(() => {
		setHoveredLabel(null);
	}, []);

	const renderYTick = useCallback(
		(tickProps: { x?: number | string; y?: number | string; payload?: { value?: number } }) => {
			const { x = 0, y = 0, payload } = tickProps;
			const val = Number(payload?.value ?? 0);
			const isZero = val === 0;
			let label = isZero ? "$0" : formatYAxisTick(val, currency);
			if (yTicks) {
				const idx = yDomainTicks.indexOf(val);
				if (idx !== -1 && yTicks[yTicks.length - 1 - idx]) {
					label = yTicks[yTicks.length - 1 - idx];
				}
			}
			return (
				<text
					x={Number(x)}
					y={Number(y)}
					dy={4}
					textAnchor="end"
					fontSize={11}
					fontWeight={isZero ? 600 : 500}
					fill={isZero ? "var(--text-secondary)" : "var(--text-muted)"}
				>
					{label}
				</text>
			);
		},
		[currency, yTicks, yDomainTicks],
	);

	const renderTooltipContent = useCallback(
		(tooltipProps: {
			active?: boolean;
			payload?: ReadonlyArray<{ payload?: CashflowChartDatum }>;
		}) => {
			if (!tooltipProps.active || !tooltipProps.payload?.length) {
				return null;
			}
			const datum = tooltipProps.payload[0]?.payload;
			if (!datum) return null;
			return <CashflowVarianceGlassCard point={datum} currency={currency} />;
		},
		[currency],
	);

	const plotHeightClass = compact ? "h-[200px]" : "h-[278px]";

	return (
		<div
			className={cn(
				"glass-surface glass-rim relative z-[1] flex flex-col justify-between gap-3.5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
				className,
			)}
		>
			{/* Header: Title, Timeframe Filter, Subtitle, Series Legend */}
			<div className="flex flex-col gap-1.5">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h2 className="type-h3 text-foreground">{title}</h2>
					<div
						role="tablist"
						aria-label="Chart timeframe"
						className="glass-subtle inline-flex h-8 items-center gap-0.5 rounded-full border border-[var(--border-subtle)] p-1"
					>
						{TIMEFRAME_LIST.map((tf) => {
							const isSelected = timeframe === tf;
							return (
								<button
									key={tf}
									type="button"
									role="tab"
									aria-selected={isSelected}
									onClick={() => handleTimeframeChange(tf)}
									className={cn(
										"inline-flex h-6 min-w-[36px] items-center justify-center rounded-full px-2.5 text-xs font-semibold transition-colors",
										isSelected
											? "bg-primary text-primary-foreground"
											: "text-muted-foreground hover:text-foreground",
									)}
								>
									{tf}
								</button>
							);
						})}
					</div>
				</div>

				<div className="flex flex-wrap items-center justify-between gap-3">
					<p className="type-body-sm text-muted-foreground">{activeSubtitle}</p>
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

			{/* Stage / Dual-Tone Capsule Plot built with shadcn ChartContainer + Recharts */}
			<div className="relative pt-1">
				{restingPoint && restingPopoverStyle && (
					<div
						style={restingPopoverStyle}
						className="pointer-events-none absolute top-3 z-20 hidden sm:block"
					>
						<CashflowVarianceGlassCard point={restingPoint} currency={currency} />
					</div>
				)}
				<ChartPlotContext.Provider value={plotContext}>
					<ChartContainer
						config={CASHFLOW_CHART_CONFIG}
						className={cn("aspect-auto w-full", plotHeightClass)}
					>
						<BarChart
							data={chartData}
							stackOffset="sign"
							barCategoryGap="16%"
							margin={BAR_CHART_MARGIN}
							onMouseMove={handleChartMouseMove}
							onMouseLeave={handleChartMouseLeave}
						>
							<defs>
								<pattern
									id={hatchPatternId}
									width="7"
									height="7"
									patternTransform="rotate(45)"
									patternUnits="userSpaceOnUse"
								>
									<rect width="7" height="7" fill="var(--chart-expense)" />
									<line
										x1="0"
										y1="0"
										x2="0"
										y2="7"
										stroke="var(--bg-canvas-base)"
										strokeWidth="2.2"
										strokeOpacity="0.45"
									/>
								</pattern>
							</defs>

							<CartesianGrid vertical={false} stroke="var(--border-subtle)" strokeDasharray="4 4" />

							<YAxis
								domain={[-scaleMax, scaleMax]}
								ticks={yDomainTicks}
								axisLine={false}
								tickLine={false}
								width={48}
								tick={renderYTick}
							/>

							<XAxis
								dataKey="label"
								axisLine={false}
								tickLine={false}
								tickMargin={8}
								tick={X_AXIS_TICK}
							/>

							<ReferenceLine y={0} stroke="var(--text-muted)" strokeWidth={1} />

							<ChartTooltip
								cursor={false}
								wrapperStyle={TOOLTIP_WRAPPER_STYLE}
								allowEscapeViewBox={TOOLTIP_ESCAPE_VIEWBOX}
								offset={14}
								content={renderTooltipContent}
							/>

							<Bar
								dataKey="income"
								stackId="cashflow"
								maxBarSize={44}
								isAnimationActive={false}
								activeBar={false}
								background={LANE_BACKGROUND}
								shape={INCOME_BAR_SHAPE}
							/>

							<Bar
								dataKey="negExpense"
								stackId="cashflow"
								maxBarSize={44}
								isAnimationActive={false}
								activeBar={false}
								shape={EXPENSE_BAR_SHAPE}
							/>
						</BarChart>
					</ChartContainer>
				</ChartPlotContext.Provider>
			</div>
		</div>
	);
});
