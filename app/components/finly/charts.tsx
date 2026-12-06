import { cn } from "cn";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { StatusPill } from "~/components/finly/brand";
import {
	type CashflowBarPoint,
	type CurrencyCode,
	EXPENSE_BREAKDOWN_ITEMS,
	FORECAST_RUNWAY_POINTS,
	formatMoney,
	REPORT_ALLOCATION_ITEMS,
} from "~/lib/finly-data";

type TimeframeKey = "1W" | "1M" | "3M" | "6M" | "1Y";

const TIMEFRAME_SLICES: Record<TimeframeKey, (data: CashflowBarPoint[]) => CashflowBarPoint[]> = {
	"1W": (d) => d.slice(-4),
	"1M": (d) => d.slice(-6),
	"3M": (d) => d.slice(-6),
	"6M": (d) => d.slice(-6),
	"1Y": (d) => d,
};

export function CashflowCapsuleChart({
	title = "Cashflow Overview",
	subtitle = "12-month cashflow · Peak Oct 2026",
	data,
	defaultActiveLabel = "Oct",
	scaleMax = 20000,
	yTicks = ["+$20k", "+$10k", "$0", "-$10k", "-$20k"],
	currency = "USD",
	compact = false,
	className,
}: {
	title?: string;
	subtitle?: string;
	data: CashflowBarPoint[];
	defaultActiveLabel?: string;
	scaleMax?: number;
	yTicks?: [string, string, string, string, string];
	currency?: CurrencyCode;
	compact?: boolean;
	className?: string;
}) {
	const [timeframe, setTimeframe] = useState<TimeframeKey>("1Y");
	const [activeLabel, setActiveLabel] = useState<string>(defaultActiveLabel);

	const visibleData = useMemo(() => TIMEFRAME_SLICES[timeframe](data), [data, timeframe]);
	const activePoint = useMemo(
		() => visibleData.find((p) => p.label === activeLabel) ?? visibleData[visibleData.length - 1],
		[visibleData, activeLabel],
	);

	const net = activePoint ? activePoint.income - activePoint.expense : 0;
	const halfHeight = compact ? 84 : 114;

	return (
		<div
			className={cn(
				"glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
				className,
			)}
		>
			{/* Header: Title, Timeframe Pills, Subtitle, Series Legend */}
			<div className="flex flex-col gap-2">
				<div className="flex flex-wrap items-center justify-between gap-3">
					<h2 className="type-h3 text-foreground">{title}</h2>
					<div
						role="tablist"
						aria-label="Chart timeframe"
						className="glass-subtle inline-flex items-center gap-0.5 rounded-full border border-[var(--border-subtle)] p-1"
					>
						{(["1W", "1M", "3M", "6M", "1Y"] as TimeframeKey[]).map((tf) => {
							const isSelected = timeframe === tf;
							return (
								<button
									key={tf}
									type="button"
									role="tab"
									aria-selected={isSelected}
									onClick={() => setTimeframe(tf)}
									className={cn(
										"relative rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
										isSelected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
									)}
								>
									{isSelected && (
										<motion.span
											layoutId={`tf-pill-${title}`}
											className="glass-elevated absolute inset-0 rounded-full"
											transition={{ type: "spring", stiffness: 480, damping: 34 }}
										/>
									)}
									<span className="relative z-10">{tf}</span>
								</button>
							);
						})}
					</div>
				</div>

				<div className="flex flex-wrap items-center justify-between gap-2">
					<p className="type-body-sm text-muted-foreground">{subtitle}</p>
					<div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
						<span className="inline-flex items-center gap-1.5">
							<span className="size-2.5 rounded-full bg-[var(--chart-income)]" />
							Income
						</span>
						<span className="inline-flex items-center gap-1.5">
							<span className="glass-hatch-expense size-2.5 rounded-full" />
							Expenses
						</span>
					</div>
				</div>
			</div>

			{/* Dual-Tone Capsule Plot */}
			<div className="relative flex gap-3 pt-1">
				{/* Y-Axis Scale */}
				<div
					className="flex shrink-0 flex-col justify-between text-right text-[11px] font-medium text-[var(--text-muted)] tabular-nums"
					style={{ height: halfHeight * 2 }}
				>
					{yTicks.map((tick) => (
						<span key={tick} className="leading-none">
							{tick}
						</span>
					))}
				</div>

				{/* Plot Area */}
				<div className="relative flex-1 min-w-0">
					{/* Floating Variance Glass Popover */}
					{activePoint && (
						<div className="glass-popover glass-rim mb-3 inline-flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[18px] px-3.5 py-2 text-xs sm:absolute sm:top-0 sm:right-2 sm:z-10 sm:mb-0">
							<div className="flex items-center gap-2">
								<span className="font-semibold text-foreground">{activePoint.fullLabel}</span>
								<span
									className={cn(
										"rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
										net >= 0
											? "bg-positive-glass text-positive-text"
											: "bg-neutral-glass text-neutral-text",
									)}
								>
									{formatMoney(net, currency, { signed: true, decimals: 0 })} Net
								</span>
							</div>
							<div className="flex items-center gap-3 tabular-nums">
								<span className="text-muted-foreground">
									Income{" "}
									<strong className="font-semibold text-positive-text">
										{formatMoney(activePoint.income, currency, { signed: true, decimals: 0 })}
									</strong>
								</span>
								<span className="text-muted-foreground">
									Expenses{" "}
									<strong className="font-semibold text-foreground">
										{formatMoney(-activePoint.expense, currency, { signed: true, decimals: 0 })}
									</strong>
								</span>
							</div>
						</div>
					)}

					{/* Gridlines + Capsules */}
					<div className="relative flex flex-col">
						<div className="relative" style={{ height: halfHeight * 2 }}>
							{/* Horizontal Gridlines */}
							<div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
								{yTicks.map((tick, idx) => (
									<div
										key={tick}
										className={cn(
											"w-full border-t",
											idx === 2
												? "border-[var(--border-input-default)]"
												: "border-dashed border-[var(--border-subtle)]",
										)}
									/>
								))}
							</div>

							{/* Capsule Columns */}
							<div
								className="relative z-[1] grid h-full items-center gap-1.5 sm:gap-2"
								style={{
									gridTemplateColumns: `repeat(${visibleData.length}, minmax(0, 1fr))`,
								}}
							>
								{visibleData.map((point) => {
									const isActive = point.label === activePoint?.label;
									const incPx = Math.max(
										10,
										Math.round((point.income / scaleMax) * (halfHeight - 10)),
									);
									const expPx = Math.max(
										10,
										Math.round((point.expense / scaleMax) * (halfHeight - 10)),
									);
									return (
										<button
											key={point.label}
											type="button"
											onClick={() => setActiveLabel(point.label)}
											aria-label={`${point.fullLabel}: Income ${formatMoney(point.income, currency)}, Expenses ${formatMoney(point.expense, currency)}`}
											className={cn(
												"group/bar relative flex h-full flex-col items-center justify-center rounded-[14px] px-1 transition-colors",
												isActive
													? "bg-brand-tint border border-[var(--border-subtle)]"
													: "hover:bg-glass-subtle",
											)}
										>
											{/* Top Half (Income above $0) */}
											<div
												className="flex w-full items-end justify-center pb-1"
												style={{ height: halfHeight }}
											>
												<motion.div
													initial={{ scaleY: 0.4, opacity: 0.7 }}
													animate={{ scaleY: 1, opacity: 1 }}
													transition={{ type: "spring", stiffness: 320, damping: 28 }}
													style={{ height: incPx, transformOrigin: "bottom" }}
													className={cn(
														"w-full max-w-[34px] rounded-[8px] transition-opacity",
														isActive
															? "bg-[var(--chart-income)]"
															: "bg-[var(--chart-income)]/35 group-hover/bar:bg-[var(--chart-income)]/65",
													)}
												/>
											</div>

											{/* Bottom Half (Expense below $0) */}
											<div
												className="flex w-full items-start justify-center pt-1"
												style={{ height: halfHeight }}
											>
												<motion.div
													initial={{ scaleY: 0.4, opacity: 0.7 }}
													animate={{ scaleY: 1, opacity: 1 }}
													transition={{ type: "spring", stiffness: 320, damping: 28 }}
													style={{ height: expPx, transformOrigin: "top" }}
													className={cn(
														"w-full max-w-[34px] rounded-[8px] transition-opacity",
														isActive
															? "glass-hatch-expense"
															: "bg-neutral-glass group-hover/bar:bg-foreground/25",
													)}
												/>
											</div>
										</button>
									);
								})}
							</div>
						</div>

						{/* X-Axis Labels */}
						<div
							className="mt-2 grid gap-1.5 text-center sm:gap-2"
							style={{
								gridTemplateColumns: `repeat(${visibleData.length}, minmax(0, 1fr))`,
							}}
						>
							{visibleData.map((point) => {
								const isActive = point.label === activePoint?.label;
								return (
									<button
										key={point.label}
										type="button"
										onClick={() => setActiveLabel(point.label)}
										className={cn(
											"text-[11px] transition-colors",
											isActive
												? "font-semibold text-brand-link"
												: "font-medium text-[var(--text-muted)] hover:text-foreground",
										)}
									>
										{point.label}
									</button>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

const TICK_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export function ExpenseBreakdownCard({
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
			<div className="flex items-start justify-between gap-3">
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
			<div className="flex h-3.5 w-full gap-1 overflow-hidden">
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
}

export function ExpenseAllocationDonut({ currency = "USD" }: { currency?: CurrencyCode }) {
	const r = 46;
	const c = 2 * Math.PI * r;
	let offset = 0;

	return (
		<div className="glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
			<div className="flex items-center justify-between">
				<h3 className="type-h3 text-foreground">Expense Allocation</h3>
				<StatusPill tone="neutral">Q4 2026</StatusPill>
			</div>

			<div className="flex flex-wrap items-center gap-5">
				<div className="relative flex size-[120px] shrink-0 items-center justify-center">
					<svg viewBox="0 0 120 120" className="size-full -rotate-90">
						<title>Expense allocation donut chart</title>
						{REPORT_ALLOCATION_ITEMS.map((item) => {
							const segLen = (item.percent / 100) * c;
							const gap = 4;
							const dash = `${Math.max(0, segLen - gap)} ${c}`;
							const dashOffset = -offset;
							offset += segLen;
							return (
								<circle
									key={item.label}
									cx="60"
									cy="60"
									r={r}
									fill="none"
									stroke={item.tone}
									strokeWidth="14"
									strokeLinecap="round"
									strokeDasharray={dash}
									strokeDashoffset={dashOffset}
								/>
							);
						})}
					</svg>
					<div className="absolute inset-0 flex flex-col items-center justify-center text-center">
						<span className="font-heading text-lg font-semibold text-foreground tabular-nums">
							{formatMoney(28100, currency, { compact: true })}
						</span>
						<span className="text-[11px] text-muted-foreground">Total Spend</span>
					</div>
				</div>

				<div className="flex min-w-[140px] flex-1 flex-col gap-2.5">
					{REPORT_ALLOCATION_ITEMS.map((item) => (
						<div key={item.label} className="flex items-center justify-between gap-2 text-xs">
							<span className="flex items-center gap-2 text-muted-foreground">
								<span className="size-2.5 rounded-full" style={{ backgroundColor: item.tone }} />
								{item.label}
							</span>
							<span className="font-semibold text-foreground tabular-nums">{item.percent}%</span>
						</div>
					))}
				</div>
			</div>

			<div className="glass-subtle rounded-[16px] px-4 py-3 text-xs text-muted-foreground">
				Operations and tools are 68% of spend. Tax reserve is on track.
			</div>
		</div>
	);
}

export function ForecastRunwayChart() {
	const [activeIdx, setActiveIdx] = useState(4); // Apr
	const width = 300;
	const height = 140;
	const padX = 14;
	const minVal = 6000;
	const maxVal = 24000;

	const toX = (i: number) => padX + (i / (FORECAST_RUNWAY_POINTS.length - 1)) * (width - padX * 2);
	const toY = (val: number) => height - 16 - ((val - minVal) / (maxVal - minVal)) * (height - 32);

	const incPts = FORECAST_RUNWAY_POINTS.map((p, i) => `${toX(i)},${toY(p.income)}`).join(" ");
	const expPts = FORECAST_RUNWAY_POINTS.map((p, i) => `${toX(i)},${toY(p.expense)}`).join(" ");
	const areaPath = `M ${toX(0)},${height - 14} L ${FORECAST_RUNWAY_POINTS.map((p, i) => `${toX(i)},${toY(p.income)}`).join(" L ")} L ${toX(FORECAST_RUNWAY_POINTS.length - 1)},${height - 14} Z`;

	const focusX = toX(activeIdx);
	const focusIncY = toY(FORECAST_RUNWAY_POINTS[activeIdx].income);
	const focusExpY = toY(FORECAST_RUNWAY_POINTS[activeIdx].expense);

	return (
		<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
			<div className="flex items-center justify-between">
				<h3 className="type-h3 text-foreground">Forecast & Runway</h3>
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
				<div className="glass-elevated glass-rim absolute top-0 right-1 z-10 rounded-full px-3 py-1 text-xs font-semibold text-positive-text">
					+21.4% projected
				</div>

				<svg viewBox={`0 0 ${width} ${height}`} className="h-[148px] w-full overflow-visible">
					<title>6-month income and expense forecast</title>
					<defs>
						<linearGradient id="finlyForecastGrad" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="var(--chart-income)" stopOpacity="0.28" />
							<stop offset="100%" stopColor="var(--chart-income)" stopOpacity="0" />
						</linearGradient>
					</defs>
					{[24, 72, 120].map((y) => (
						<line
							key={y}
							x1={0}
							x2={width}
							y1={y}
							y2={y}
							stroke="var(--border-subtle)"
							strokeDasharray="3 3"
						/>
					))}
					<path d={areaPath} fill="url(#finlyForecastGrad)" />
					<polyline
						fill="none"
						stroke="var(--chart-income)"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						points={incPts}
					/>
					<polyline
						fill="none"
						stroke="var(--chart-expense)"
						strokeWidth="2"
						strokeDasharray="4 4"
						strokeLinecap="round"
						strokeLinejoin="round"
						points={expPts}
					/>
					<line
						x1={focusX}
						x2={focusX}
						y1={16}
						y2={height - 14}
						stroke="var(--border-input-default)"
						strokeDasharray="3 3"
					/>
					<circle
						cx={focusX}
						cy={focusIncY}
						r="4.5"
						fill="var(--chart-income)"
						stroke="var(--bg-canvas-base)"
						strokeWidth="2"
					/>
					<circle
						cx={focusX}
						cy={focusExpY}
						r="4.5"
						fill="var(--text-primary)"
						stroke="var(--bg-canvas-base)"
						strokeWidth="2"
					/>
				</svg>

				<div className="mt-1 grid grid-cols-6 text-center">
					{FORECAST_RUNWAY_POINTS.map((p, idx) => (
						<button
							key={p.month}
							type="button"
							onClick={() => setActiveIdx(idx)}
							className={cn(
								"text-[11px] transition-colors",
								idx === activeIdx
									? "font-semibold text-brand-link"
									: "font-medium text-[var(--text-muted)] hover:text-foreground",
							)}
						>
							{p.month}
						</button>
					))}
				</div>
			</div>

			<div className="glass-subtle rounded-[16px] px-4 py-3 text-xs text-muted-foreground">
				9.4 months of runway if current client income stays steady.
			</div>
		</div>
	);
}
