import { cn } from "cn";
import { type ComponentProps, lazy, Suspense } from "react";
import { StatusPill } from "~/components/brand";
import type { ExpenseAllocationDonut as ExpenseAllocationDonutType } from "~/components/charts/expense-allocation-donut";
import type { ForecastRunwayChart as ForecastRunwayChartType } from "~/components/charts/forecast-runway-chart";
import { useDeferredMount } from "~/hooks/use-deferred-mount";

const LazyAllocationDonut = lazy(() =>
	import("~/components/charts/expense-allocation-donut").then((mod) => ({
		default: mod.ExpenseAllocationDonut,
	})),
);

const LazyRunwayChart = lazy(() =>
	import("~/components/charts/forecast-runway-chart").then((mod) => ({
		default: mod.ForecastRunwayChart,
	})),
);

function ExpenseAllocationSkeleton() {
	return (
		<div className="glass-surface glass-rim flex flex-1 flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
			<div className="flex items-center justify-between">
				<h3 className="type-h3 text-foreground">Expense Allocation</h3>
				<StatusPill tone="neutral">Q4 2026</StatusPill>
			</div>

			<div
				role="status"
				aria-busy="true"
				aria-label="Loading expense allocation chart"
				className="flex flex-col items-center gap-6 sm:flex-row"
			>
				<div className="size-[188px] shrink-0 rounded-full border-[22px] border-glass-subtle xl:size-[216px]" />
				<div className="flex w-full min-w-[180px] flex-1 flex-col gap-3">
					<div className="glass-subtle h-[46px] rounded-[14px] border border-[var(--border-subtle)]" />
					<div className="glass-subtle h-[46px] rounded-[14px] border border-[var(--border-subtle)]" />
					<div className="glass-subtle h-[46px] rounded-[14px] border border-[var(--border-subtle)]" />
					<div className="glass-subtle h-[46px] rounded-[14px] border border-[var(--border-subtle)]" />
				</div>
			</div>

			<div className="glass-subtle rounded-[20px] px-3.5 py-3 text-xs text-muted-foreground">
				Operations and tools are 68% of spend. Tax reserve is on track.
			</div>
		</div>
	);
}

function ForecastRunwaySkeleton() {
	return (
		<div className="glass-surface glass-rim flex h-full flex-1 flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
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

			<div
				role="status"
				aria-busy="true"
				aria-label="Loading forecast and runway chart"
				className="glass-subtle h-[220px] w-full rounded-[20px] sm:h-[250px]"
			/>

			<div className="glass-subtle rounded-[20px] px-3.5 py-3 text-xs text-muted-foreground">
				9.4 months of runway if current client income stays steady.
			</div>
		</div>
	);
}

export function LazyExpenseAllocationDonut(
	props: ComponentProps<typeof ExpenseAllocationDonutType>,
) {
	const { ref, shouldMount } = useDeferredMount();
	const skeleton = <ExpenseAllocationSkeleton />;

	return (
		<div ref={ref} className="flex h-full min-w-0 flex-col">
			{shouldMount ? (
				<Suspense fallback={skeleton}>
					<LazyAllocationDonut {...props} />
				</Suspense>
			) : (
				skeleton
			)}
		</div>
	);
}

export function LazyForecastRunwayChart(props: ComponentProps<typeof ForecastRunwayChartType>) {
	const { ref, shouldMount } = useDeferredMount();
	const skeleton = <ForecastRunwaySkeleton />;

	return (
		<div ref={ref} className={cn("flex h-full min-w-0 flex-1 flex-col")}>
			{shouldMount ? (
				<Suspense fallback={skeleton}>
					<LazyRunwayChart {...props} />
				</Suspense>
			) : (
				skeleton
			)}
		</div>
	);
}
