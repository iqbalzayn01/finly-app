import { memo } from "react";
import { StatusPill } from "~/components/brand";
import { type CurrencyCode, formatMoney, REPORT_ALLOCATION_ITEMS } from "~/lib/finly-data";

const DONUT_RADIUS = 46;
const DONUT_CIRCUMFERENCE = 2 * Math.PI * DONUT_RADIUS;
const DONUT_GAP = 4;

// Precompute static donut SVG dash geometry once at module load.
const DONUT_SEGMENTS = (() => {
	let offset = 0;
	return REPORT_ALLOCATION_ITEMS.map((item) => {
		const segLen = (item.percent / 100) * DONUT_CIRCUMFERENCE;
		const dash = `${Math.max(0, segLen - DONUT_GAP)} ${DONUT_CIRCUMFERENCE}`;
		const dashOffset = -offset;
		offset += segLen;
		return { ...item, dash, dashOffset };
	});
})();

export const ExpenseAllocationDonut = memo(function ExpenseAllocationDonut({
	currency = "USD",
}: {
	currency?: CurrencyCode;
}) {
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
						{DONUT_SEGMENTS.map((seg) => (
							<circle
								key={seg.label}
								cx="60"
								cy="60"
								r={DONUT_RADIUS}
								fill="none"
								stroke={seg.tone}
								strokeWidth="14"
								strokeLinecap="round"
								strokeDasharray={seg.dash}
								strokeDashoffset={seg.dashOffset}
							/>
						))}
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
});
