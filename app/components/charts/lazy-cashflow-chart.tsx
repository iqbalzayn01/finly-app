import { cn } from "cn";
import { type ComponentProps, lazy, Suspense } from "react";
import { CashflowChartSkeleton } from "~/components/charts/cashflow-chart-skeleton";
import type { CashflowCapsuleChart as CashflowCapsuleChartType } from "~/components/charts/cashflow-overview-chart";
import { useDeferredMount } from "~/hooks/use-deferred-mount";

const LazyCashflowOverviewChart = lazy(() =>
	import("~/components/charts/cashflow-overview-chart").then((mod) => ({
		default: mod.CashflowCapsuleChart,
	})),
);

export function LazyCashflowCapsuleChart(props: ComponentProps<typeof CashflowCapsuleChartType>) {
	const { ref, shouldMount } = useDeferredMount();
	const skeleton = (
		<CashflowChartSkeleton
			title={props.title}
			subtitle={props.subtitle}
			compact={props.compact}
			className={cn("flex-1", props.className)}
		/>
	);

	return (
		<div ref={ref} className="flex h-full min-w-0 flex-col">
			{shouldMount ? (
				<Suspense fallback={skeleton}>
					<LazyCashflowOverviewChart {...props} className={cn("flex-1", props.className)} />
				</Suspense>
			) : (
				skeleton
			)}
		</div>
	);
}
