import { cn } from "cn";
import { useState } from "react";
import { FORECAST_RUNWAY_POINTS } from "~/lib/finly-data";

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
