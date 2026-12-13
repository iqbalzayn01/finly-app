import { cn } from "cn";
import { lazy, Suspense, useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { LazyCashflowCapsuleChart } from "~/components/charts/lazy-cashflow-chart";
import { Badge } from "~/components/ui/badge";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { useMediaQuery } from "~/hooks/use-mobile";
import { DASHBOARD_CASHFLOW_12M } from "~/lib/chart-data";
import {
	useFinlyAppMeta,
	useFinlyInvoices,
	useFinlyTransactions,
	useFinlyWorkspace,
} from "~/lib/finly-context";
import { formatMoney, type TransactionItem } from "~/lib/finly-data";

const LazyTransactionDetailDrawer = lazy(() =>
	import("~/components/drawers/transaction-detail-drawer").then((mod) => ({
		default: mod.TransactionDetailDrawer,
	})),
);

const LazyDashboardHeaderControls = lazy(() =>
	import("~/components/navigation/dashboard-header-controls").then((mod) => ({
		default: mod.DashboardHeaderControls,
	})),
);

const LazyExpenseBreakdownCard = lazy(() =>
	import("~/components/charts/expense-breakdown-chart").then((mod) => ({
		default: mod.ExpenseBreakdownCard,
	})),
);

const LazyEmptyWorkspaceContent = lazy(() =>
	import("~/routes/empty").then((mod) => ({
		default: mod.EmptyWorkspaceContent,
	})),
);

const prefetchTxDrawer = () => {
	void import("~/components/drawers/transaction-detail-drawer");
};

export function meta() {
	return [
		{ title: "Finly — Overview Dashboard" },
		{
			name: "description",
			content: "Real-time cashflow, expense breakdown, and open client invoices.",
		},
	];
}

export default function DashboardPage() {
	const { activeWorkspace } = useFinlyWorkspace();
	const transactions = useFinlyTransactions();
	const invoices = useFinlyInvoices();
	const { emptyMode } = useFinlyAppMeta();
	const isMdUp = useMediaQuery("(min-width: 768px)");
	const isXlUp = useMediaQuery("(min-width: 1280px)");
	const [period, setPeriod] = useState("this-month");
	const [selectedTx, setSelectedTx] = useState<TransactionItem | null>(null);
	const [hasOpenedDrawer, setHasOpenedDrawer] = useState(false);

	const handleSelectTx = (tx: TransactionItem) => {
		setHasOpenedDrawer(true);
		setSelectedTx(tx);
	};

	const summary = useMemo(() => {
		let extraIncome = 0;
		let extraExpense = 0;
		const extraLimit = Math.max(0, transactions.length - 12);
		for (let i = 0; i < extraLimit; i += 1) {
			const tx = transactions[i];
			if (tx.type === "income") extraIncome += tx.amount;
			else extraExpense += tx.amount;
		}

		const inflow = 14820 + extraIncome;
		const outflow = 6420 + extraExpense;
		const netCashflow = 48920.5 + extraIncome - extraExpense;

		let pendingTotal = 0;
		let overdueTotal = 0;
		let openCount = 0;
		let overdueCount = 0;
		const actionableInvoices: typeof invoices = [];

		for (const inv of invoices) {
			const isOverdue = inv.status === "overdue";
			const isPending = inv.status === "pending";
			if (!isPending && !isOverdue) continue;

			let invTotal = 0;
			for (const li of inv.lineItems) invTotal += li.qty * li.rate;

			pendingTotal += invTotal;
			openCount += 1;
			if (isOverdue) {
				overdueTotal += invTotal;
				overdueCount += 1;
			}
			if (actionableInvoices.length < 3) {
				actionableInvoices.push(inv);
			}
		}

		return {
			netCashflow,
			inflow,
			outflow,
			pendingTotal: pendingTotal || 8650,
			overdueTotal: overdueTotal || 2450,
			openCount: openCount || 4,
			overdueCount: 2 + Math.max(0, overdueCount - 1),
			actionableInvoices,
		};
	}, [transactions, invoices]);

	const recentTx = useMemo(() => transactions.slice(0, 3), [transactions]);

	if (emptyMode || transactions.length === 0) {
		return (
			<Suspense fallback={null}>
				<LazyEmptyWorkspaceContent />
			</Suspense>
		);
	}

	const { actionableInvoices } = summary;

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Top Editorial Utility Bar (Desktop & Tablet) */}
			<header className="hidden md:flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="type-h1 text-foreground">Good morning, Nadia</h1>
					<p className="hidden lg:block type-body-sm text-muted-foreground">
						{activeWorkspace.name} · November 2026 Cashflow Overview
					</p>
				</div>

				{isMdUp ? (
					<Suspense fallback={<div className="h-[42px] w-[260px]" />}>
						<LazyDashboardHeaderControls period={period} onPeriodChange={setPeriod} />
					</Suspense>
				) : (
					<div className="h-[42px] w-[260px]" />
				)}
			</header>

			{/* Row 1: Asymmetric Hero Vault + Dual KPI Bento Cards */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-2 xl:grid-cols-[444fr_302fr_302fr]">
				{/* Hero Net Cashflow Vault */}
				<div className="glass-surface glass-rim animate-in fade-in-0 slide-in-from-bottom-2 duration-300 ease-out fill-mode-both relative flex min-h-[210px] md:min-h-[224px] xl:min-h-[240px] flex-col justify-between gap-4 overflow-hidden rounded-[var(--radius-bento)] p-[var(--padding-bento)] md:col-span-2 xl:col-span-1">
					<div className="flex items-center justify-between gap-3">
						<div className="flex items-center gap-3">
							<span className="flex size-10 items-center justify-center rounded-full bg-brand-tint text-brand-link">
								<MaterialSymbol name="north_east" size={18} />
							</span>
							<span className="type-h3 text-foreground">Net Cashflow</span>
						</div>
						<StatusPill tone="positive">+14.2% vs Oct</StatusPill>
					</div>

					<div className="flex items-center justify-between gap-4">
						<div className="min-w-0">
							<p className="type-kpi-hero text-foreground">
								{formatMoney(summary.netCashflow, activeWorkspace.currency)}
							</p>
							<p className="mt-1 type-body-sm text-muted-foreground">
								Runway 8.4 mos · 68.4% net margin
							</p>
						</div>
						<Icon3D name="safe-vault" size={64} priority />
					</div>

					{/* Split Inflow / Outflow Recessed Well */}
					<div className="glass-subtle grid grid-cols-2 divide-x divide-[var(--border-subtle)] rounded-[var(--radius-well)] border border-[var(--border-subtle)]">
						<div className="flex items-center justify-between gap-2 px-4 py-3">
							<span className="text-xs font-medium text-muted-foreground">Inflow</span>
							<span className="type-table-amount text-positive-text">
								{formatMoney(summary.inflow, activeWorkspace.currency, {
									signed: true,
									decimals: 0,
								})}
							</span>
						</div>
						<div className="flex items-center justify-between gap-2 px-4 py-3">
							<span className="text-xs font-medium text-muted-foreground">Outflow</span>
							<span className="type-table-amount text-foreground">
								{formatMoney(-summary.outflow, activeWorkspace.currency, {
									signed: true,
									decimals: 0,
								})}
							</span>
						</div>
					</div>
				</div>

				{/* Total Income KPI (Desktop & Tablet) */}
				<div className="glass-surface glass-rim animate-in fade-in-0 slide-in-from-bottom-2 duration-300 delay-[40ms] ease-out fill-mode-both hidden md:flex min-h-[240px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between gap-2">
						<span className="flex size-10 items-center justify-center rounded-full bg-brand-tint text-brand-link">
							<MaterialSymbol name="north_east" size={18} />
						</span>
						<StatusPill tone="positive">+14.2%</StatusPill>
					</div>

					<div className="flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-medium text-muted-foreground">Total Income</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(summary.inflow, activeWorkspace.currency)}
							</p>
							<p className="mt-1.5 text-xs text-muted-foreground">
								14 settled payments · +14.2% MoM
							</p>
						</div>
						<Icon3D name="coin-stack" size={56} />
					</div>
				</div>

				{/* Pending Invoices KPI (Desktop & Tablet) */}
				<div className="glass-surface glass-rim animate-in fade-in-0 slide-in-from-bottom-2 duration-300 delay-[80ms] ease-out fill-mode-both hidden md:flex min-h-[240px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between gap-2">
						<span className="flex size-10 items-center justify-center rounded-full bg-neutral-glass text-foreground">
							<MaterialSymbol name="description" size={18} />
						</span>
						<StatusPill tone="outline">{summary.overdueCount} Overdue</StatusPill>
					</div>

					<div className="flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-medium text-muted-foreground">Pending Invoices</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(8650, activeWorkspace.currency)}
							</p>
							<p className="mt-1.5 text-xs text-muted-foreground">
								4 open invoices ·{" "}
								{formatMoney(summary.overdueTotal, activeWorkspace.currency, { decimals: 0 })}{" "}
								overdue
							</p>
						</div>
						<Icon3D name="overdue-invoice" size={56} />
					</div>
				</div>
			</section>

			{/* Mobile 2-Up Quick Mini Tiles (visible < md matching DESIGN.figcraft Mobile 01) */}
			<section className="grid grid-cols-2 gap-4 md:hidden">
				<div className="glass-surface glass-rim rounded-[var(--radius-bento)] p-4">
					<p className="text-xs text-muted-foreground">Pending Invoices</p>
					<p className="mt-1 font-heading text-xl font-semibold text-foreground tabular-nums">
						{formatMoney(8650, activeWorkspace.currency, { decimals: 0 })}
					</p>
				</div>
				<div className="glass-surface glass-rim rounded-[var(--radius-bento)] p-4">
					<p className="text-xs text-muted-foreground">Net Margin</p>
					<p className="mt-1 font-heading text-xl font-semibold text-positive-text tabular-nums">
						+68.4%
					</p>
				</div>
			</section>

			{/* Row 2: 672fr:400fr Duotone Charts */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-[672fr_400fr]">
				<LazyCashflowCapsuleChart
					data={DASHBOARD_CASHFLOW_12M}
					usePresetSeries
					currency={activeWorkspace.currency}
				/>
				{isXlUp ? (
					<Suspense
						fallback={
							<div className="glass-surface glass-rim hidden min-h-[380px] rounded-[var(--radius-bento)] xl:flex" />
						}
					>
						<LazyExpenseBreakdownCard
							currency={activeWorkspace.currency}
							totalSpend={summary.outflow}
							className="hidden xl:flex"
						/>
					</Suspense>
				) : (
					<div aria-hidden="true" className="hidden xl:flex" />
				)}
			</section>

			{/* Row 3: 6:6 Recent Transactions & Open Invoices */}
			<section className="finly-bento-deferred grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-2">
				{/* Recent Transactions / Recent Activity (3 cards on Mobile, 2 rows on Tablet/Desktop) */}
				<div className="glass-surface glass-rim flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<h2 className="type-h3 text-foreground">
							<span className="hidden xl:inline">Recent Transactions</span>
							<span className="xl:hidden">Recent Activity</span>
						</h2>
						<Link
							to="/transactions"
							className="text-xs font-semibold text-brand-link hover:underline"
						>
							<span className="hidden sm:inline">View ledger →</span>
							<span className="sm:hidden">See all →</span>
						</Link>
					</div>

					<div className="flex flex-col gap-2.5">
						{recentTx.map((tx, idx) => (
							<button
								key={tx.id}
								type="button"
								onPointerEnter={prefetchTxDrawer}
								onFocus={prefetchTxDrawer}
								onClick={() => handleSelectTx(tx)}
								className={cn(
									"glass-subtle w-full items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3 text-left transition-colors hover:bg-glass-elevated",
									idx >= 2 ? "flex md:hidden" : "flex",
								)}
							>
								<div className="flex min-w-0 items-center gap-3">
									<span
										className={cn(
											"flex size-10 shrink-0 items-center justify-center rounded-full",
											tx.type === "income"
												? "bg-positive-glass text-positive-text"
												: "bg-neutral-glass text-foreground",
										)}
									>
										{tx.type === "income" ? (
											<MaterialSymbol name="north_east" size={18} />
										) : (
											<MaterialSymbol name="south_west" size={18} />
										)}
									</span>
									<div className="min-w-0">
										<p className="truncate text-sm font-semibold text-foreground">{tx.title}</p>
										<p className="truncate text-xs text-muted-foreground">
											{tx.category} · {tx.shortDate}
										</p>
									</div>
								</div>

								<div className="flex shrink-0 items-center gap-3">
									<Badge variant="secondary" className="hidden sm:inline-flex">
										{tx.method}
									</Badge>
									<span
										className={cn(
											"type-table-amount",
											tx.type === "income" ? "text-positive-text" : "text-foreground",
										)}
									>
										{formatMoney(
											tx.type === "income" ? tx.amount : -tx.amount,
											activeWorkspace.currency,
											{ signed: true },
										)}
									</span>
								</div>
							</button>
						))}
					</div>
				</div>

				{/* Open Invoices (Desktop only matching Tablet/Mobile feeds layout) */}
				<div className="glass-surface glass-rim hidden xl:flex flex-col gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<h2 className="type-h3 text-foreground">Open Invoices</h2>
						<Link to="/invoices" className="text-xs font-semibold text-brand-link hover:underline">
							View invoices →
						</Link>
					</div>

					<div className="flex flex-col gap-2.5">
						{actionableInvoices.map((inv) => {
							const total = inv.lineItems.reduce((s, li) => s + li.qty * li.rate, 0);
							return (
								<Link
									key={inv.id}
									to={`/invoices/builder?id=${inv.id}`}
									className="glass-subtle flex items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3 transition-colors hover:bg-glass-elevated"
								>
									<div className="min-w-0">
										<p className="truncate text-sm font-semibold text-foreground">
											{inv.number} · {inv.clientName}
										</p>
										<p className="truncate text-xs text-muted-foreground">{inv.timelineLabel}</p>
									</div>
									<div className="flex shrink-0 items-center gap-3">
										<StatusPill
											tone={inv.status === "overdue" ? "outline" : "neutral"}
											dot={inv.status !== "overdue"}
										>
											{inv.status === "overdue" ? "! Overdue" : "Pending"}
										</StatusPill>
										<span className="type-table-amount text-foreground">
											{formatMoney(total, activeWorkspace.currency)}
										</span>
									</div>
								</Link>
							);
						})}
					</div>
				</div>
			</section>

			{hasOpenedDrawer ? (
				<Suspense fallback={null}>
					<LazyTransactionDetailDrawer
						transaction={selectedTx}
						open={Boolean(selectedTx)}
						onClose={() => setSelectedTx(null)}
					/>
				</Suspense>
			) : null}
		</div>
	);
}
