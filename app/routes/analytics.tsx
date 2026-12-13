import { cn } from "cn";
import { lazy, Suspense, useState } from "react";
import { Icon3D, StatusPill } from "~/components/brand";
import { LazyCashflowCapsuleChart } from "~/components/charts/lazy-cashflow-chart";
import {
	LazyExpenseAllocationDonut,
	LazyForecastRunwayChart,
} from "~/components/charts/lazy-report-charts";
import { Separator } from "~/components/ui/separator";
import { useMediaQuery } from "~/hooks/use-mobile";
import { REPORTS_CAPSULE_SERIES, REPORTS_CASHFLOW_12M } from "~/lib/chart-data";
import { useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney } from "~/lib/finly-data";

const LazyAnalyticsHeaderControls = lazy(() =>
	import("~/components/navigation/analytics-header-controls").then((mod) => ({
		default: mod.AnalyticsHeaderControls,
	})),
);

export function meta() {
	return [{ title: "Finly — Financial Reports" }];
}

const HEALTH_PIPS = Array.from({ length: 20 }, (_, idx) => idx + 1);

export default function AnalyticsPage() {
	const { activeWorkspace } = useFinlyWorkspace();
	const isMdUp = useMediaQuery("(min-width: 768px)");
	const [accountFilter, setAccountFilter] = useState("all");
	const [fiscalPeriod, setFiscalPeriod] = useState("ytd-2026");

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Single-Row Financial Reports Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Financial Reports</h1>

				<div className="hidden md:flex flex-wrap items-center gap-2.5">
					{isMdUp ? (
						<Suspense fallback={<div className="h-[42px] w-[420px]" />}>
							<LazyAnalyticsHeaderControls
								accountFilter={accountFilter}
								onAccountFilterChange={setAccountFilter}
								fiscalPeriod={fiscalPeriod}
								onFiscalPeriodChange={setFiscalPeriod}
							/>
						</Suspense>
					) : (
						<div className="h-[42px] w-[420px]" />
					)}
				</div>
			</header>

			{/* Mobile Hero KPI (visible < md matching DESIGN.figcraft Mobile 06 Reports) */}
			<section className="glass-surface glass-rim flex flex-col gap-3 rounded-[var(--radius-bento)] p-5 md:hidden">
				<div className="flex items-center justify-between">
					<StatusPill tone="positive">+14.2%</StatusPill>
				</div>
				<div className="flex items-end justify-between">
					<div>
						<p className="text-xs text-muted-foreground">Q4 Net Profit</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(34120, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">68.4% net operating margin</p>
					</div>
					<Icon3D name="coin-stack" size={52} priority />
				</div>
			</section>

			{/* Asymmetric 724:348 Hero Bento Row */}
			<section className="grid grid-cols-1 items-stretch gap-[var(--gutter-bento)] xl:grid-cols-[724fr_348fr]">
				<LazyCashflowCapsuleChart
					title="Income vs. Expenses"
					subtitle="12-month income vs. expenses · Peak May 2026"
					data={REPORTS_CASHFLOW_12M}
					seriesByTimeframe={REPORTS_CAPSULE_SERIES}
					defaultActiveLabel="May"
					scaleMax={40000}
					yTicks={["$40k", "$20k", "$0", "-$20k", "-$40k"]}
					currency={activeWorkspace.currency}
				/>

				{/* Stacked Financial Summary & Health Rail */}
				<div className="glass-surface glass-rim flex h-full flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-start justify-between gap-2">
						<div>
							<p className="text-xs text-muted-foreground">Total Income · YTD 2026</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(384567.45, activeWorkspace.currency)}
							</p>
						</div>
						<StatusPill tone="positive">+8.7%</StatusPill>
					</div>

					<Separator />

					<div className="flex items-start justify-between gap-2">
						<div>
							<p className="text-xs text-muted-foreground">Total Expenses · YTD 2026</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(328942.6, activeWorkspace.currency)}
							</p>
						</div>
						<StatusPill tone="neutral">-6.3%</StatusPill>
					</div>

					<Separator />

					<div className="flex items-start justify-between gap-2">
						<div>
							<p className="text-xs text-muted-foreground">Net Cashflow · YTD 2026</p>
							<p className="mt-1 type-kpi-card text-positive-text">
								{formatMoney(55624.85, activeWorkspace.currency)}
							</p>
						</div>
						<StatusPill tone="positive">+21.4%</StatusPill>
					</div>

					<Separator />

					{/* 20-Tick Segmented Health Score */}
					<div className="flex flex-col gap-2.5">
						<div className="flex items-center justify-between text-xs">
							<span className="font-semibold text-foreground">Cashflow &amp; Tax Readiness</span>
							<span className="font-heading text-sm font-semibold text-brand-link tabular-nums">
								76/100
							</span>
						</div>
						<div
							role="progressbar"
							aria-label="Cashflow and tax readiness score"
							aria-valuenow={76}
							aria-valuemin={0}
							aria-valuemax={100}
							className="grid w-full grid-cols-20 gap-1"
						>
							{HEALTH_PIPS.map((pip) => (
								<span
									key={`health-${pip}`}
									className={cn(
										"h-[22px] rounded-[4px] transition-colors",
										pip <= 15 ? "bg-primary" : "bg-glass-subtle",
									)}
								/>
							))}
						</div>
						<p className="text-xs leading-[18px] text-muted-foreground">
							11% tax reserve funded · Healthy Q4 balance
						</p>
					</div>
				</div>
			</section>

			{/* Bottom 2-Column Bento Grid (Expense Allocation + Forecast & Runway) */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] lg:grid-cols-2">
				<LazyExpenseAllocationDonut currency={activeWorkspace.currency} />
				<div className="hidden md:flex flex-col">
					{isMdUp ? <LazyForecastRunwayChart currency={activeWorkspace.currency} /> : null}
				</div>
			</section>
		</div>
	);
}
