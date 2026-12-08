import { cn } from "cn";
import { useState } from "react";
import { Icon3D, StatusPill } from "~/components/brand";
import { CashflowCapsuleChart } from "~/components/charts/cashflow-overview-chart";
import { ExpenseAllocationDonut } from "~/components/charts/expense-allocation-donut";
import { ForecastRunwayChart } from "~/components/charts/forecast-runway-chart";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "~/components/ui/select";
import { Separator } from "~/components/ui/separator";
import { toast } from "~/components/ui/toast";
import { useFinly } from "~/lib/finly-context";
import { formatMoney, REPORTS_CASHFLOW_12M } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Financial Reports & Analytics" }];
}

const ACCOUNT_FILTERS = [
	{ label: "All Accounts", value: "all" },
	{ label: "Wise USD (···· 9104)", value: "wise" },
	{ label: "BCA Checking (···· 4821)", value: "bca" },
];

const FISCAL_PERIODS = [
	{ label: "FY 2026 · YTD", value: "ytd-2026" },
	{ label: "Q4 2026", value: "q4-2026" },
	{ label: "Full Year 2025", value: "fy-2025" },
];

const HEALTH_PIPS = Array.from({ length: 20 }, (_, idx) => idx + 1);

const REPORT_TABS = [
	"Summary",
	"Cashflow & Forecast",
	"Profit & Tax Reserve",
	"Client & Category Margin",
] as const;

export default function AnalyticsPage() {
	const { activeWorkspace } = useFinly();
	const [accountFilter, setAccountFilter] = useState("all");
	const [fiscalPeriod, setFiscalPeriod] = useState("ytd-2026");
	const [activeTab, setActiveTab] = useState<(typeof REPORT_TABS)[number]>("Summary");
	const [prompt, setPrompt] = useState("");
	const [assistantReply, setAssistantReply] = useState(
		"Cashflow is healthy with +21.4% net margin. Client retainers cover Q4 costs and your 11% tax reserve.",
	);

	const handleAskFinly = (e: React.FormEvent) => {
		e.preventDefault();
		const q = prompt.trim().toLowerCase();
		if (!q) return;
		if (q.includes("tax") || q.includes("vat")) {
			setAssistantReply(
				"Your 11% VAT reserve stands at $1,630.20 for November. All 30/32 receipts are OCR-verified ahead of Q4 filing.",
			);
		} else if (q.includes("invoice") || q.includes("overdue")) {
			setAssistantReply(
				"92% of 2026 invoices are settled. Serein Botanicals (#FNL-2026-083, $2,450) is 4 days past due with an auto-reminder queued.",
			);
		} else if (q.includes("runway") || q.includes("margin")) {
			setAssistantReply(
				"At $34,120 Q4 net profit and 68.4% operating margin, Northstar Studio maintains 9.4 months of runway.",
			);
		} else {
			setAssistantReply(
				`YTD net profit is ${formatMoney(55624.85, activeWorkspace.currency)} (+21.4% YoY). Projected May inflow reaches $21.4k if retainers hold steady.`,
			);
		}
		setPrompt("");
	};

	activeTab === "Summary"
		? "Income vs. Expenses"
		: activeTab === "Cashflow & Forecast"
			? "Forecast & Runway"
			: activeTab === "Profit & Tax Reserve"
				? "Profit & Tax Reserve"
				: "Client & Category Margin";

	const tabNote =
		activeTab === "Summary"
			? "12-month income vs. expenses · Peak May 2026"
			: activeTab === "Cashflow & Forecast"
				? "Rolling 12-month trajectory + 6-month runway projection"
				: activeTab === "Profit & Tax Reserve"
					? "Net margin & 11% VAT reserve readiness across Q1–Q4"
					: "Margin contribution by top client retainers & studio categories";

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Analytical Header & Scope Filters */}
			<header className="flex flex-col gap-4">
				<div className="flex flex-wrap items-center justify-between gap-4">
					<h1 className="type-h1 text-foreground">Financial Reports &amp; Analytics</h1>

					<div className="hidden md:flex flex-wrap items-center gap-2.5">
						<Select
							items={ACCOUNT_FILTERS}
							value={accountFilter}
							onValueChange={(v) => v && setAccountFilter(v)}
						>
							<SelectTrigger className="h-[42px] rounded-full px-4">
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{ACCOUNT_FILTERS.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>

						<Select
							items={FISCAL_PERIODS}
							value={fiscalPeriod}
							onValueChange={(v) => v && setFiscalPeriod(v)}
						>
							<SelectTrigger className="h-[42px] rounded-full px-4">
								<MaterialSymbol name="calendar_today" size={15} className="text-muted-foreground" />
								<SelectValue />
							</SelectTrigger>
							<SelectContent>
								<SelectGroup>
									{FISCAL_PERIODS.map((item) => (
										<SelectItem key={item.value} value={item.value}>
											{item.label}
										</SelectItem>
									))}
								</SelectGroup>
							</SelectContent>
						</Select>
					</div>
				</div>

				{/* Sub-Nav Report Tabs + Export Pill */}
				<div className="hidden md:flex flex-wrap items-center justify-between gap-3">
					<nav aria-label="Report views" className="flex flex-wrap items-center gap-2">
						{REPORT_TABS.map((t) => {
							const active = activeTab === t;
							return (
								<button
									key={t}
									type="button"
									onClick={() => setActiveTab(t)}
									className={cn(
										"rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
										active
											? "border-primary bg-brand-tint text-brand-link"
											: "glass-surface border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
									)}
								>
									{t}
								</button>
							);
						})}
					</nav>

					<Button
						variant="outline"
						onClick={() =>
							toast.add({
								title: "Analyst report pack exported",
								description: `${activeTab} PDF & CSV bundle downloaded.`,
								type: "success",
							})
						}
					>
						<MaterialSymbol name="download" size={18} data-icon="inline-start" />
						Export PDF / CSV ↓
					</Button>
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
					<Icon3D name="coin-stack" size={52} />
				</div>
			</section>

			{/* Asymmetric 724:348 Hero Bento Row */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] xl:grid-cols-[724fr_348fr]">
				<CashflowCapsuleChart
					title={
						activeTab === "Summary"
							? "Income vs. Expenses"
							: activeTab === "Cashflow & Forecast"
								? "Forecast & Runway"
								: activeTab === "Profit & Tax Reserve"
									? "Profit & Tax Reserve"
									: "Client & Category Margin"
					}
					subtitle={tabNote}
					data={REPORTS_CASHFLOW_12M}
					defaultActiveLabel="May"
					scaleMax={40000}
					yTicks={["+$40k", "+$20k", "$0", "-$20k", "-$40k"]}
					currency={activeWorkspace.currency}
				/>

				{/* Stacked Financial Summary & Health Rail */}
				<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex flex-col gap-4">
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
								<p className="text-xs text-muted-foreground">Net Profit Margin · YTD 2026</p>
								<p className="mt-1 type-kpi-card text-positive-text">
									{formatMoney(55624.85, activeWorkspace.currency)}
								</p>
							</div>
							<StatusPill tone="positive">+21.4%</StatusPill>
						</div>
					</div>

					{/* 20-Tick Segmented Health Score */}
					<div className="flex flex-col gap-2.5">
						<div className="flex items-center justify-between text-xs">
							<span className="font-semibold text-foreground">Cashflow &amp; Tax Readiness</span>
							<span className="font-heading text-sm font-semibold text-foreground tabular-nums">
								76/100
							</span>
						</div>
						<div className="grid grid-cols-20 gap-[5px]">
							{HEALTH_PIPS.map((pip) => (
								<span
									key={`health-${pip}`}
									className={cn("h-3 rounded-full", pip <= 15 ? "bg-primary" : "bg-neutral-glass")}
								/>
							))}
						</div>
						<p className="text-[11px] text-muted-foreground">
							11% tax reserve funded · Healthy Q4 balance
						</p>
					</div>
				</div>
			</section>

			{/* Bottom 3-Column Analyst Bento Grid */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] lg:grid-cols-3">
				<ExpenseAllocationDonut currency={activeWorkspace.currency} />
				<div className="hidden md:flex flex-col">
					<ForecastRunwayChart />
				</div>

				{/* Signature Finly Assistant Anchor Card */}
				<div className="glass-analyst glass-rim hidden md:flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-start justify-between gap-3">
						<div className="flex items-center gap-3">
							<Icon3D name="trend-ribbon" size={44} />
							<div>
								<h3 className="type-h3 text-[var(--text-analyst-primary)]">Finly Assistant</h3>
								<p className="text-xs text-[var(--text-analyst-secondary)]">Q4 Summary</p>
							</div>
						</div>
						<span className="flex size-8 items-center justify-center rounded-full bg-[var(--bg-analyst-pill)] text-[var(--text-analyst-primary)]">
							<MaterialSymbol name="north_east" size={16} />
						</span>
					</div>

					<p className="type-body text-[var(--text-analyst-primary)]">{assistantReply}</p>

					<div className="flex flex-wrap gap-2">
						<Badge className="bg-[var(--bg-analyst-pill)] text-[var(--text-analyst-primary)]">
							Spending Trends: Stable
						</Badge>
						<Badge className="bg-[var(--bg-analyst-pill)] text-[var(--text-analyst-primary)]">
							Invoices: 92% Collected
						</Badge>
					</div>

					<form
						onSubmit={handleAskFinly}
						className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[var(--bg-analyst-pill)] pr-1.5 pl-4"
					>
						<input
							type="text"
							value={prompt}
							onChange={(e) => setPrompt(e.target.value)}
							placeholder="Ask Finly..."
							className="w-full bg-transparent text-xs text-[var(--text-analyst-primary)] outline-none placeholder:text-[var(--text-analyst-secondary)]"
						/>
						<button
							type="submit"
							aria-label="Ask Finly"
							className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-brand-hover"
						>
							<MaterialSymbol name="arrow_forward" size={16} />
						</button>
					</form>
				</div>
			</section>
		</div>
	);
}
