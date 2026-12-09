import { Link } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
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
				<h1 className="type-h1 text-foreground">Welcome to Finly, Nadia</h1>
				<p className="type-body-sm text-muted-foreground">
					{activeWorkspace.name} · Ready for your first transaction or client invoice
				</p>
			</div>

			{/* Zeroed KPI Row */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-3">
				<div className="glass-surface glass-rim flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral">0.0%</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Net Cashflow</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">Add your first entry to begin</p>
					</div>
					<Icon3D name="glass-wallet" size={64} priority />
				</div>
				<div className="glass-surface glass-rim flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral">0.0%</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Total Income</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">No client payments yet</p>
					</div>
					<Icon3D name="coin-stack" size={64} priority />
				</div>
				<div className="glass-surface glass-rim hidden md:flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral">0.0%</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Total Expenses</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">No expenses logged yet</p>
					</div>
					<Icon3D name="piggy-vault" size={64} priority />
				</div>
			</section>

			{/* Center Empty State Hero Bento */}
			<section className="glass-surface glass-rim flex min-h-[360px] flex-col items-center justify-center rounded-[var(--radius-bento-lg)] p-8 text-center md:p-12">
				<div className="flex size-[72px] items-center justify-center rounded-full bg-brand-tint">
					<Icon3D name="paid-invoice" size={56} priority />
				</div>
				<h2 className="mt-4 type-h2 text-foreground">No invoices yet</h2>
				<p className="mt-1.5 max-w-md type-body text-muted-foreground">
					Create your first invoice and track client payments in one place.
				</p>
				<div className="mt-5 flex flex-wrap justify-center gap-3">
					<Button render={<Link to="/invoices/builder" />} nativeButton={false}>
						Create First Invoice
					</Button>
				</div>
			</section>

			{/* 3 Quick-Start Onboarding Step Cards (Desktop only) */}
			<section className="hidden xl:grid grid-cols-3 gap-[var(--gutter-bento)]">
				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="growth-rocket" size={56} />
						<StatusPill tone="positive">Step 01</StatusPill>
					</div>
					<div>
						<h3 className="text-sm font-semibold text-foreground">Log First Income or Expense</h3>
						<p className="mt-1 text-xs text-muted-foreground">
							Record a client payment or scan a receipt in under 5 seconds.
						</p>
					</div>
					<Button variant="outline" size="sm" onClick={() => openQuickEntry()} className="w-fit">
						Open Quick Entry →
					</Button>
				</div>

				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="digital-contract" size={56} />
						<StatusPill tone="neutral">Step 02</StatusPill>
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
						Configure Brand →
					</Button>
				</div>

				<div className="glass-surface glass-rim flex min-h-[238px] flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div className="flex items-center justify-between">
						<Icon3D name="savings-target" size={56} />
						<StatusPill tone="neutral">Step 03</StatusPill>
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
