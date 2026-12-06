import { cn } from "cn";
import { PlusIcon } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Icon3D, StatusPill } from "~/components/finly/brand";
import { Button } from "~/components/ui/button";
import { useFinly } from "~/lib/finly-context";
import { formatMoney, type InvoiceStatus } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Invoices & Client Pipeline" }];
}

export function InvoicesSubNav({ active }: { active: "pipeline" | "builder" | "clients" }) {
	const items = [
		{ id: "pipeline", label: "Invoice Pipeline", to: "/invoices" },
		{ id: "builder", label: "Invoice Builder", to: "/invoices/builder" },
		{ id: "clients", label: "Clients & Categories", to: "/clients" },
	] as const;

	return (
		<nav
			aria-label="Invoices and clients sections"
			className="glass-subtle inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1"
		>
			{items.map((item) => (
				<Link
					key={item.id}
					to={item.to}
					className={cn(
						"rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
						active === item.id
							? "glass-elevated text-foreground"
							: "text-muted-foreground hover:text-foreground",
					)}
				>
					{item.label}
				</Link>
			))}
		</nav>
	);
}

export default function InvoicesPage() {
	const { invoices, activeWorkspace, markInvoiceStatus, sendInvoiceReminders } = useFinly();
	const [statusFilter, setStatusFilter] = useState<"all" | InvoiceStatus>("all");

	const stats = useMemo(() => {
		const paid = invoices.filter((i) => i.status === "paid");
		const pending = invoices.filter((i) => i.status === "pending");
		const overdue = invoices.filter((i) => i.status === "overdue");
		const draft = invoices.filter((i) => i.status === "draft");

		const sum = (list: typeof invoices) =>
			list.reduce((acc, inv) => acc + inv.lineItems.reduce((s, li) => s + li.qty * li.rate, 0), 0);

		return {
			paidSum: 18420 + Math.max(0, sum(paid) - 6600),
			pendingSum: 6200 + Math.max(0, sum(pending) - 3200),
			overdueSum: sum(overdue),
			totalPipeline: sum(invoices),
			counts: {
				all: invoices.length,
				pending: pending.length,
				overdue: overdue.length,
				paid: paid.length,
				draft: draft.length,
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
				<div className="flex flex-col gap-2.5">
					<h1 className="type-h1 text-foreground">Invoices &amp; Client Pipeline</h1>
					<InvoicesSubNav active="pipeline" />
				</div>

				<Button render={<Link to="/invoices/builder" />} nativeButton={false}>
					<PlusIcon strokeWidth={2} data-icon="inline-start" />
					Create Invoice
				</Button>
			</header>

			{/* 3 Summary KPIs */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-3">
				<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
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

				<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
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

				<div className="glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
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
					<span>INVOICE ID · CLIENT &amp; SETTLEMENT TIMELINE</span>
					<span>PIPELINE STATUS · AMOUNT ({activeWorkspace.currency})</span>
				</div>

				<div className="flex flex-col gap-2.5">
					{filtered.map((inv) => {
						const total = inv.lineItems.reduce((s, li) => s + li.qty * li.rate, 0);
						return (
							<div
								key={inv.id}
								className="glass-subtle flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] px-4 py-3.5 transition-colors hover:bg-glass-elevated"
							>
								<Link to={`/invoices/builder?id=${inv.id}`} className="min-w-0 flex-1">
									<p className="truncate text-sm font-semibold text-foreground">
										{inv.number} · {inv.clientName}
									</p>
									<p className="truncate text-xs text-muted-foreground">{inv.timelineLabel}</p>
								</Link>

								<div className="flex shrink-0 items-center gap-3">
									{inv.status !== "paid" && (
										<Button
											variant="ghost"
											size="xs"
											onClick={() => markInvoiceStatus(inv.id, "paid")}
										>
											Mark Paid
										</Button>
									)}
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
							Showing {filtered.length} of {invoices.length} invoices ·{" "}
							{formatMoney(stats.totalPipeline, activeWorkspace.currency)} active pipeline ·
							Auto-reminders scheduled for {stats.counts.overdue} overdue items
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
