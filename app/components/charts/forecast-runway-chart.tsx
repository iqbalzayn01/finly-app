import { memo, useCallback, useId, useState } from "react";
import { Area, CartesianGrid, ComposedChart, Line, ReferenceLine, XAxis, YAxis } from "recharts";
import { type ChartConfig, ChartContainer, ChartTooltip } from "~/components/ui/chart";
import { FORECAST_RUNWAY_POINTS } from "~/lib/chart-data";
import { type CurrencyCode, formatMoney } from "~/lib/finly-data";

const FORECAST_CHART_CONFIG = {
	income: {
		label: "In",
		color: "var(--chart-income)",
	},
	expense: {
		label: "Out",
		color: "var(--chart-expense)",
	},
} satisfies ChartConfig;

interface ForecastDatum {
	month: string;
	income: number;
	expense: number;
}

const CHART_MARGIN = { top: 24, right: 12, left: 12, bottom: 4 };
const INITIAL_FORECAST_DIM = { width: 478, height: 246 };
const TOOLTIP_WRAPPER_STYLE = { zIndex: 60, pointerEvents: "none" as const, outline: "none" };
const Y_DOMAIN: [number, number] = [6000, 24000];
const Y_TICKS = [9000, 15000, 21000];

function ForecastGlassTooltip({
	active,
	payload,
	currency,
}: {
	active?: boolean;
	payload?: ReadonlyArray<{ payload?: ForecastDatum }>;
	currency: CurrencyCode;
}) {
	if (!active || !payload?.length) return null;
	const pt = payload[0]?.payload;
	if (!pt) return null;
	const projectedNet = pt.income - pt.expense;

	return (
		<div className="glass-popover glass-rim min-w-[188px] rounded-[20px] px-3.5 py-2.5 text-xs shadow-[var(--shadow-drawer)]">
			<div className="flex items-center justify-between gap-3">
				<span className="font-heading font-semibold text-foreground">{pt.month} Forecast</span>
				<span className="font-semibold text-positive-text tabular-nums">
					{formatMoney(projectedNet, currency, { signed: true, decimals: 0 })}
				</span>
			</div>

			<div className="mt-1.5 flex items-center justify-between gap-4">
				<span className="inline-flex items-center gap-1.5 text-muted-foreground">
					<span className="size-2 shrink-0 rounded-full bg-[var(--chart-income)]" />
					Projected In
				</span>
				<span className="font-semibold text-positive-text tabular-nums">
					{formatMoney(pt.income, currency, { decimals: 0 })}
				</span>
			</div>

			<div className="mt-1 flex items-center justify-between gap-4">
				<span className="inline-flex items-center gap-1.5 text-muted-foreground">
					<span className="size-2 shrink-0 rounded-full bg-[var(--chart-expense)]" />
					Projected Out
				</span>
				<span className="font-semibold text-foreground tabular-nums">
					{formatMoney(pt.expense, currency, { decimals: 0 })}
				</span>
			</div>
		</div>
	);
}

export const ForecastRunwayChart = memo(function ForecastRunwayChart({
	currency = "USD",
}: {
	currency?: CurrencyCode;
}) {
	const [focusMonth, setFocusMonth] = useState("Apr");
	const [isHovering, setIsHovering] = useState(false);
	const gradId = `finlyForecastGrad-${useId().replace(/:/g, "")}`;

	const handleChartMouseMove = useCallback(
		(state: { isTooltipActive?: boolean; activeLabel?: string | number }) => {
			if (state?.isTooltipActive && typeof state.activeLabel === "string") {
				setIsHovering(true);
				setFocusMonth(state.activeLabel);
			}
		},
		[],
	);

	const handleChartMouseLeave = useCallback(() => {
		setIsHovering(false);
		setFocusMonth("Apr");
	}, []);

	const renderXAxisTick = useCallback(
		(props: { x?: number | string; y?: number | string; payload?: { value?: string } }) => {
			const val = props.payload?.value ?? "";
			const active = val === focusMonth;
			return (
				<text
					x={Number(props.x ?? 0)}
					y={Number(props.y ?? 0)}
					dy={12}
					textAnchor="middle"
					fontSize={11.5}
					fontWeight={active ? 700 : 500}
					fill={active ? "var(--brand-text-link)" : "var(--text-muted)"}
					className="select-none"
				>
					{val}
				</text>
			);
		},
		[focusMonth],
	);

	const renderIncomeDot = useCallback(
		(dotProps: { cx?: number; cy?: number; payload?: ForecastDatum; index?: number }) => {
			if (
				isHovering ||
				!dotProps.payload ||
				dotProps.payload.month !== focusMonth ||
				typeof dotProps.cx !== "number" ||
				typeof dotProps.cy !== "number"
			) {
				return <g key={`inc-dot-empty-${dotProps.index ?? 0}`} />;
			}
			return (
				<circle
					key={`inc-dot-${dotProps.payload.month}`}
					cx={dotProps.cx}
					cy={dotProps.cy}
					r={4.5}
					fill="var(--chart-income)"
					stroke="var(--bg-canvas-base)"
					strokeWidth={2}
				/>
			);
		},
		[focusMonth, isHovering],
	);

	const renderExpenseDot = useCallback(
		(dotProps: { cx?: number; cy?: number; payload?: ForecastDatum; index?: number }) => {
			if (
				isHovering ||
				!dotProps.payload ||
				dotProps.payload.month !== focusMonth ||
				typeof dotProps.cx !== "number" ||
				typeof dotProps.cy !== "number"
			) {
				return <g key={`exp-dot-empty-${dotProps.index ?? 0}`} />;
			}
			return (
				<circle
					key={`exp-dot-${dotProps.payload.month}`}
					cx={dotProps.cx}
					cy={dotProps.cy}
					r={4.5}
					fill="var(--text-primary)"
					stroke="var(--bg-canvas-base)"
					strokeWidth={2}
				/>
			);
		},
		[focusMonth, isHovering],
	);

	const renderTooltipContent = useCallback(
		(props: { active?: boolean; payload?: ReadonlyArray<{ payload?: ForecastDatum }> }) => (
			<ForecastGlassTooltip active={props.active} payload={props.payload} currency={currency} />
		),
		[currency],
	);

	return (
		<div className="glass-surface glass-rim flex h-full flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
			<div className="flex items-center justify-between">
				<h3 className="type-h3 text-foreground">Forecast &amp; Runway</h3>
				<div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
					<span className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-[var(--chart-income)]" />
						In
					</span>
					<span className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-full bg-[var(--chart-expense)]" />
						Out
					</span>
				</div>
			</div>

			<div className="relative">
				<div className="glass-elevated glass-rim pointer-events-none absolute top-0 right-1 z-10 rounded-full px-3 py-1 text-xs font-semibold text-positive-text">
					+21.4% projected
				</div>

				<ChartContainer
					config={FORECAST_CHART_CONFIG}
					initialDimension={INITIAL_FORECAST_DIM}
					className="aspect-auto h-[220px] w-full sm:h-[250px]"
				>
					<ComposedChart
						data={FORECAST_RUNWAY_POINTS}
						margin={CHART_MARGIN}
						onMouseMove={handleChartMouseMove}
						onMouseLeave={handleChartMouseLeave}
					>
						<defs>
							<linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="var(--chart-income)" stopOpacity={0.28} />
								<stop offset="100%" stopColor="var(--chart-income)" stopOpacity={0} />
							</linearGradient>
						</defs>

						<CartesianGrid vertical={false} stroke="var(--border-subtle)" strokeDasharray="3 3" />

						<YAxis hide domain={Y_DOMAIN} ticks={Y_TICKS} />

						<XAxis
							dataKey="month"
							axisLine={false}
							tickLine={false}
							interval={0}
							tickMargin={8}
							tick={renderXAxisTick}
						/>

						{!isHovering && (
							<ReferenceLine
								x={focusMonth}
								stroke="var(--border-input-default)"
								strokeDasharray="3 3"
							/>
						)}

						<ChartTooltip
							cursor={{ stroke: "var(--border-input-default)", strokeDasharray: "3 3" }}
							wrapperStyle={TOOLTIP_WRAPPER_STYLE}
							content={renderTooltipContent}
						/>

						<Area
							type="monotone"
							dataKey="income"
							stroke="var(--chart-income)"
							strokeWidth={2.5}
							fill={`url(#${gradId})`}
							isAnimationActive={false}
							dot={renderIncomeDot}
							activeDot={{
								r: 5,
								fill: "var(--chart-income)",
								stroke: "var(--bg-canvas-base)",
								strokeWidth: 2,
							}}
						/>

						<Line
							type="monotone"
							dataKey="expense"
							stroke="var(--chart-expense)"
							strokeWidth={2}
							strokeDasharray="4 4"
							isAnimationActive={false}
							dot={renderExpenseDot}
							activeDot={{
								r: 5,
								fill: "var(--text-primary)",
								stroke: "var(--bg-canvas-base)",
								strokeWidth: 2,
							}}
						/>
					</ComposedChart>
				</ChartContainer>
			</div>

			<div className="glass-subtle rounded-[20px] px-3.5 py-3 text-xs text-muted-foreground">
				9.4 months of runway if current client income stays steady.
			</div>
		</div>
	);
});
