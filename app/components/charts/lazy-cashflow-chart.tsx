import { type ComponentProps, lazy, Suspense } from "react";
import { CashflowChartSkeleton } from "~/components/charts/cashflow-chart-skeleton";
import type { CashflowCapsuleChart as CashflowCapsuleChartType } from "~/components/charts/cashflow-overview-chart";

const LazyCashflowOverviewChart = lazy(() =>
	import("~/components/charts/cashflow-overview-chart").then((mod) => ({
		default: mod.CashflowCapsuleChart,
	})),
);

export function prefetchCashflowChart() {
	return import("~/components/charts/cashflow-overview-chart");
}

export function LazyCashflowCapsuleChart(props: ComponentProps<typeof CashflowCapsuleChartType>) {
	return (
		<Suspense
			fallback={
				<CashflowChartSkeleton
					title={props.title}
					subtitle={props.subtitle}
					compact={props.compact}
					className={props.className}
				/>
			}
		>
			<LazyCashflowOverviewChart {...props} />
		</Suspense>
	);
}
