import { Link } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { useFinlyActions, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Welcome to Finly" }];
}

export function EmptyWorkspaceContent() {
	const { activeWorkspace } = useFinlyWorkspace();
	const { openQuickEntry } = useFinlyActions();

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			<div>
				<h1 className="type-h1 text-foreground">
					<span className="hidden md:inline">Welcome to Finly, Nadia</span>
					<span className="md:hidden">Welcome, Nadia</span>
				</h1>
				<p className="type-body-sm text-muted-foreground">
					{activeWorkspace.name} ·{" "}
					<span className="hidden md:inline">
						Ready for your first transaction or client invoice
					</span>
					<span className="md:hidden">Ready to log your first entry</span>
				</p>
			</div>

			{/* Zeroed KPI Row */}
			<section className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-[var(--gutter-bento)]">
				<div className="glass-surface glass-rim flex items-end justify-between gap-2 rounded-[var(--radius-bento)] p-4 md:gap-3 md:p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral" className="gap-1">
							<MaterialSymbol name="remove" size={14} />
							0.0%
						</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Net Cashflow</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 hidden text-xs text-muted-foreground md:block">
							Add your first entry to begin
						</p>
					</div>
					<Icon3D name="glass-wallet" size={64} className="hidden sm:block" />
				</div>

				{/* Mobile 2-up Open Invoices zero card */}
				<div className="glass-surface glass-rim flex items-end justify-between gap-2 rounded-[var(--radius-bento)] p-4 md:hidden">
					<div>
						<StatusPill tone="neutral" className="gap-1">
							<MaterialSymbol name="remove" size={14} />
							0.0%
						</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Open Invoices</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
					</div>
					<Icon3D name="paid-invoice" size={44} className="hidden sm:block" />
				</div>

				<div className="glass-surface glass-rim hidden md:flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral" className="gap-1">
							<MaterialSymbol name="remove" size={14} />
							0.0%
						</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Total Income</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">No client payments yet</p>
					</div>
					<Icon3D name="coin-stack" size={64} />
				</div>

				<div className="glass-surface glass-rim hidden md:flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral" className="gap-1">
							<MaterialSymbol name="remove" size={14} />
							0.0%
						</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Total Expenses</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">No expenses logged yet</p>
					</div>
					<Icon3D name="piggy-vault" size={64} />
				</div>
			</section>

			{/* Center Empty State Hero Bento */}
			<section className="glass-surface glass-rim flex min-h-[360px] flex-col items-center justify-center rounded-[var(--radius-bento-lg)] p-8 text-center md:p-12">
				<div className="flex size-[72px] items-center justify-center rounded-full bg-brand-tint">
					<Icon3D name="glass-wallet" size={60} priority />
				</div>
				<h2 className="mt-4 type-h2 text-foreground">No transactions yet</h2>
				<p className="mt-1.5 max-w-md type-body text-muted-foreground">
					Record your first income or expense in under 5 seconds.
				</p>
				<div className="mt-5 flex flex-wrap justify-center gap-3">
					<Button type="button" onClick={() => openQuickEntry()}>
						+ Log First Entry
					</Button>
				</div>
			</section>

			{/* 3 Quick-Start Onboarding Step Cards (Desktop) */}
			<section className="hidden xl:grid grid-cols-3 gap-[var(--gutter-bento)]">
				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="paid-invoice" size={48} />
						<StatusPill tone="positive">Invoicing</StatusPill>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-foreground">Create Your First Invoice</h3>
						<p className="mt-1 text-xs text-muted-foreground">
							Send branded invoices and track client payments in one place.
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						render={<Link to="/invoices/builder" />}
						nativeButton={false}
						className="w-fit"
					>
						Create Invoice →
					</Button>
				</div>

				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="digital-contract" size={48} />
						<StatusPill tone="neutral">Branding</StatusPill>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-foreground">Customize Invoice Branding</h3>
						<p className="mt-1 text-xs text-muted-foreground">
							Upload your studio mark and preset 11% VAT or wire details.
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						render={<Link to="/settings" />}
						nativeButton={false}
						className="w-fit"
					>
						Set Up Brand →
					</Button>
				</div>

				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="savings-target" size={48} />
						<StatusPill tone="neutral">Runway</StatusPill>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-foreground">Set Monthly Runway Target</h3>
						<p className="mt-1 text-xs text-muted-foreground">
							Track your balance and automatic tax reserves.
						</p>
					</div>
					<Button
						variant="outline"
						size="sm"
						render={<Link to="/analytics" />}
						nativeButton={false}
						className="w-fit"
					>
						Set Runway Goal →
					</Button>
				</div>
			</section>
		</div>
	);
}

export default function EmptyPage() {
	return <EmptyWorkspaceContent />;
}
