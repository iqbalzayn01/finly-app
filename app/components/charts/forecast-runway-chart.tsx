import { cn } from "cn";
import { memo, useId, useState } from "react";
import { FORECAST_RUNWAY_POINTS } from "~/lib/finly-data";

const CHART_WIDTH = 300;
const CHART_HEIGHT = 140;
const PAD_X = 14;
const MIN_VAL = 6000;
const MAX_VAL = 24000;

const toX = (i: number) =>
	PAD_X + (i / (FORECAST_RUNWAY_POINTS.length - 1)) * (CHART_WIDTH - PAD_X * 2);
const toY = (val: number) =>
	CHART_HEIGHT - 16 - ((val - MIN_VAL) / (MAX_VAL - MIN_VAL)) * (CHART_HEIGHT - 32);

// Precompute static polyline/area geometry once rather than rebuilding on every render.
const POINT_COORDS = FORECAST_RUNWAY_POINTS.map((p, i) => ({
	month: p.month,
	x: toX(i),
	incY: toY(p.income),
	expY: toY(p.expense),
}));
const INCOME_POINTS = POINT_COORDS.map((p) => `${p.x},${p.incY}`).join(" ");
const EXPENSE_POINTS = POINT_COORDS.map((p) => `${p.x},${p.expY}`).join(" ");
const AREA_PATH = `M ${POINT_COORDS[0].x},${CHART_HEIGHT - 14} L ${POINT_COORDS.map((p) => `${p.x},${p.incY}`).join(" L ")} L ${POINT_COORDS[POINT_COORDS.length - 1].x},${CHART_HEIGHT - 14} Z`;
const GRID_Y_LINES = [24, 72, 120];

export const ForecastRunwayChart = memo(function ForecastRunwayChart() {
	const [activeIdx, setActiveIdx] = useState(4); // Apr
	const gradId = `finlyForecastGrad-${useId().replace(/:/g, "")}`;
	const focusPoint = POINT_COORDS[activeIdx];

	return (
		<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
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
				<div className="glass-elevated glass-rim absolute top-0 right-1 z-10 rounded-full px-3 py-1 text-xs font-semibold text-positive-text">
					+21.4% projected
				</div>

				<svg
					viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
					className="h-[148px] w-full overflow-visible"
				>
					<title>6-month income and expense forecast</title>
					<defs>
						<linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
							<stop offset="0%" stopColor="var(--chart-income)" stopOpacity="0.28" />
							<stop offset="100%" stopColor="var(--chart-income)" stopOpacity="0" />
						</linearGradient>
					</defs>
					{GRID_Y_LINES.map((y) => (
						<line
							key={y}
							x1={0}
							x2={CHART_WIDTH}
							y1={y}
							y2={y}
							stroke="var(--border-subtle)"
							strokeDasharray="3 3"
						/>
					))}
					<path d={AREA_PATH} fill={`url(#${gradId})`} />
					<polyline
						fill="none"
						stroke="var(--chart-income)"
						strokeWidth="2.5"
						strokeLinecap="round"
						strokeLinejoin="round"
						points={INCOME_POINTS}
					/>
					<polyline
						fill="none"
						stroke="var(--chart-expense)"
						strokeWidth="2"
						strokeDasharray="4 4"
						strokeLinecap="round"
						strokeLinejoin="round"
						points={EXPENSE_POINTS}
					/>
					<line
						x1={focusPoint.x}
						x2={focusPoint.x}
						y1={16}
						y2={CHART_HEIGHT - 14}
						stroke="var(--border-input-default)"
						strokeDasharray="3 3"
					/>
					<circle
						cx={focusPoint.x}
						cy={focusPoint.incY}
						r="4.5"
						fill="var(--chart-income)"
						stroke="var(--bg-canvas-base)"
						strokeWidth="2"
					/>
					<circle
						cx={focusPoint.x}
						cy={focusPoint.expY}
						r="4.5"
						fill="var(--text-primary)"
						stroke="var(--bg-canvas-base)"
						strokeWidth="2"
					/>
				</svg>

				<div className="mt-1 grid grid-cols-6 text-center">
					{POINT_COORDS.map((p, idx) => (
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
});
