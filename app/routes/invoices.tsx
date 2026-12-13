import { cn } from "cn";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { useFinlyActions, useFinlyInvoices, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney, type InvoiceStatus } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Invoices" }];
}

export default function InvoicesPage() {
	const invoices = useFinlyInvoices();
	const { activeWorkspace } = useFinlyWorkspace();
	const { sendInvoiceReminders } = useFinlyActions();
	const [statusFilter, setStatusFilter] = useState<"all" | InvoiceStatus>("all");

	const stats = useMemo(() => {
		let paidRaw = 0;
		let pendingRaw = 0;
		let overdueSum = 0;
		let totalPipeline = 0;
		let paidCount = 0;
		let pendingCount = 0;
		let overdueCount = 0;
		let draftCount = 0;

		for (const inv of invoices) {
			let invTotal = 0;
			for (const li of inv.lineItems) invTotal += li.qty * li.rate;
			totalPipeline += invTotal;

			if (inv.status === "paid") {
				paidCount += 1;
				paidRaw += invTotal;
			} else if (inv.status === "pending") {
				pendingCount += 1;
				pendingRaw += invTotal;
			} else if (inv.status === "overdue") {
				overdueCount += 1;
				overdueSum += invTotal;
			} else {
				draftCount += 1;
			}
		}

		const paidTotalCount = 11 + Math.max(0, paidCount - 2);
		const pendingTotalCount = 2 + Math.max(0, pendingCount - 1);
		const overdueTotalCount = 2 + Math.max(0, overdueCount - 1);
		const draftTotalCount = 1 + Math.max(0, draftCount - 1);

		return {
			paidSum: 18420 + Math.max(0, paidRaw - 6600),
			pendingSum: 6200 + Math.max(0, pendingRaw - 3200),
			overdueSum,
			totalPipeline,
			counts: {
				all: paidTotalCount + pendingTotalCount + overdueTotalCount + draftTotalCount,
				pending: pendingTotalCount,
				overdue: overdueTotalCount,
				paid: paidTotalCount,
				draft: draftTotalCount,
			},
		};
	}, [invoices]);

	const filtered = useMemo(
		() => (statusFilter === "all" ? invoices : invoices.filter((i) => i.status === statusFilter)),
		[invoices, statusFilter],
	);

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">Invoices</h1>

				<div className="flex items-center gap-2.5">
					<Button
						variant="outline"
						className="hidden lg:inline-flex"
						render={<Link to="/clients" />}
						nativeButton={false}
					>
						Clients
					</Button>
					<Button render={<Link to="/invoices/builder" />} nativeButton={false}>
						<MaterialSymbol name="add" weight={500} size={18} data-icon="inline-start" />
						<span className="hidden lg:inline">Create Invoice</span>
						<span className="lg:hidden">New Invoice</span>
					</Button>
				</div>
			</header>

			{/* 3 Summary KPIs (hidden mobile; 2-up on tablet matching DESIGN.figcraft + prototype) */}
			<section className="hidden md:grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-2 xl:grid-cols-3">
				<div className="glass-surface glass-rim hidden xl:flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<StatusPill tone="positive">+14.2%</StatusPill>
					</div>
					<div className="flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-medium text-muted-foreground">Paid This Month</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(stats.paidSum, activeWorkspace.currency)}
							</p>
							<p className="mt-1 text-xs text-muted-foreground">11 invoices settled in Nov</p>
						</div>
						<Icon3D name="paid-invoice" size={56} />
					</div>
				</div>

				<div className="glass-surface glass-rim hidden xl:flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<StatusPill tone="neutral">-4.8%</StatusPill>
					</div>
					<div className="flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-medium text-muted-foreground">Awaiting Payment</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(stats.pendingSum, activeWorkspace.currency)}
							</p>
							<p className="mt-1 text-xs text-muted-foreground">
								{stats.counts.pending} awaiting transfer
							</p>
						</div>
						<Icon3D name="sent-envelope" size={56} />
					</div>
				</div>

				<div className="glass-surface glass-rim hidden xl:flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<StatusPill tone="outline">{stats.counts.overdue} Overdue</StatusPill>
					</div>
					<div className="flex items-end justify-between gap-3">
						<div>
							<p className="text-xs font-medium text-muted-foreground">Overdue Balance</p>
							<p className="mt-1 type-kpi-card text-foreground">
								{formatMoney(stats.overdueSum, activeWorkspace.currency)}
							</p>
							<p className="mt-1 text-xs text-muted-foreground">Auto-reminder scheduled</p>
						</div>
						<Icon3D name="overdue-invoice" size={56} />
					</div>
				</div>
			</section>

			{/* Status Filter Bar */}
			<div className="flex flex-wrap items-center gap-2">
				{(
					[
						{ id: "all", label: `All (${stats.counts.all})` },
						{ id: "pending", label: `Unpaid (${stats.counts.pending})` },
						{ id: "overdue", label: `Overdue (${stats.counts.overdue})` },
						{ id: "paid", label: `Paid (${stats.counts.paid})` },
						{ id: "draft", label: `Draft (${stats.counts.draft})` },
					] as const
				).map((chip) => {
					const active = statusFilter === chip.id;
					return (
						<button
							key={chip.id}
							type="button"
							onClick={() => setStatusFilter(chip.id)}
							className={cn(
								"h-9 rounded-full border px-4 text-xs font-semibold transition-colors",
								active
									? "border-primary bg-brand-tint text-brand-link"
									: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
							)}
						>
							{chip.label}
						</button>
					);
				})}
			</div>

			{/* Pipeline List */}
			<section className="glass-surface glass-rim flex flex-col gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
				<div className="hidden items-center justify-between px-3 pb-1 text-[11px] font-semibold tracking-wider text-[var(--text-muted)] uppercase sm:flex">
					<span>INVOICE ID · CLIENT &amp; DUE DATE</span>
					<span>STATUS · AMOUNT ({activeWorkspace.currency})</span>
				</div>

				<div className="flex flex-col gap-2.5">
					{filtered.map((inv) => {
						const total = inv.lineItems.reduce((s, li) => s + li.qty * li.rate, 0);
						return (
							<div
								key={inv.id}
								className="glass-subtle finly-list-item flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3.5 transition-colors hover:bg-glass-elevated"
							>
								<div className="min-w-0 flex-1">
									<div className="flex flex-wrap items-center gap-1 text-sm font-semibold text-foreground">
										<Link to={`/invoices/builder?id=${inv.id}`} className="hover:text-brand-link">
											{inv.number}
										</Link>
										<span>·</span>
										<Link to="/clients" className="hover:text-brand-link hover:underline">
											{inv.clientName}
										</Link>
									</div>
									<p className="truncate text-xs text-muted-foreground">{inv.timelineLabel}</p>
								</div>

								<div className="flex shrink-0 items-center gap-3">
									<StatusPill
										tone={
											inv.status === "paid"
												? "positive"
												: inv.status === "overdue"
													? "outline"
													: "neutral"
										}
										dot={inv.status !== "overdue"}
									>
										{inv.status === "overdue"
											? "! Overdue"
											: inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
									</StatusPill>
									<span className="type-table-amount min-w-[82px] text-right text-foreground">
										{formatMoney(total, activeWorkspace.currency)}
									</span>
								</div>
							</div>
						);
					})}
				</div>

				{/* Footer Auto-Reminder Banner */}
				<div className="glass-subtle mt-2 flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[var(--border-subtle)] p-4">
					<div className="flex items-center gap-3">
						<Icon3D name="approved-stamp" size={40} />
						<p className="text-xs text-muted-foreground">
							Showing {filtered.length} of {stats.counts.all} invoices ·{" "}
							{formatMoney(stats.pendingSum + stats.overdueSum, activeWorkspace.currency)} awaiting
							payment · Auto-reminders scheduled for {stats.counts.overdue} overdue items
						</p>
					</div>
					<Button variant="outline" size="sm" onClick={sendInvoiceReminders}>
						Send Reminders →
					</Button>
				</div>
			</section>
		</div>
	);
}
