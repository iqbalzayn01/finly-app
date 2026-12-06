import { Link, useNavigate } from "react-router";
import { Icon3D, StatusPill } from "~/components/finly/brand";
import { Button } from "~/components/ui/button";
import { useFinly } from "~/lib/finly-context";
import { formatMoney } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Welcome to Finly" }];
}

export function EmptyWorkspaceContent() {
	const { activeWorkspace, openQuickEntry, setEmptyMode } = useFinly();
	const navigate = useNavigate();

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h1 className="type-h1 text-foreground">Welcome to Finly, Nadia</h1>
					<p className="type-body-sm text-muted-foreground">
						{activeWorkspace.name} · Ready to log your first entry
					</p>
				</div>
				<Button
					variant="outline"
					size="sm"
					onClick={() => {
						setEmptyMode(false);
						navigate("/");
					}}
				>
					Restore Demo Ledger
				</Button>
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
					<Icon3D name="glass-wallet" size={56} />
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
					<Icon3D name="coin-stack" size={56} />
				</div>
				<div className="glass-surface glass-rim flex items-end justify-between gap-3 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
					<div>
						<StatusPill tone="neutral">0.0%</StatusPill>
						<p className="mt-4 text-xs font-medium text-muted-foreground">Total Expenses</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{formatMoney(0, activeWorkspace.currency)}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">No expenses logged yet</p>
					</div>
					<Icon3D name="piggy-vault" size={56} />
				</div>
			</section>

			{/* Center Empty State Hero Bento */}
			<section className="glass-surface glass-rim flex flex-col items-center justify-center rounded-[var(--radius-bento-lg)] p-8 text-center md:p-12">
				<div className="flex size-24 items-center justify-center rounded-full bg-brand-tint">
					<Icon3D name="paid-invoice" size={64} />
				</div>
				<h2 className="mt-5 type-h2 text-foreground">No invoices yet</h2>
				<p className="mt-2 max-w-md type-body text-muted-foreground">
					Create your first invoice and track client payments in one place.
				</p>
				<div className="mt-6 flex flex-wrap justify-center gap-3">
					<Button render={<Link to="/invoices/builder" />} nativeButton={false}>
						Create First Invoice
					</Button>
				</div>

				{/* 3 Quick-Start Onboarding Step Cards */}
				<div className="mt-10 grid w-full grid-cols-1 gap-4 text-left md:grid-cols-3">
					<div className="glass-subtle flex flex-col justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] p-5">
						<div>
							<div className="flex items-center justify-between">
								<BadgePill label="Step 01" />
								<Icon3D name="growth-rocket" size={40} />
							</div>
							<h3 className="mt-3 text-sm font-semibold text-foreground">
								Log First Income or Expense
							</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								Record a client payment or scan a receipt in under 5 seconds.
							</p>
						</div>
						<button
							type="button"
							onClick={() => openQuickEntry()}
							className="text-left text-xs font-semibold text-brand-link hover:underline"
						>
							Open Quick Entry →
						</button>
					</div>

					<div className="glass-subtle flex flex-col justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] p-5">
						<div>
							<div className="flex items-center justify-between">
								<BadgePill label="Step 02" />
								<Icon3D name="digital-contract" size={40} />
							</div>
							<h3 className="mt-3 text-sm font-semibold text-foreground">
								Customize Invoice Branding
							</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								Upload your studio mark and preset 11% VAT or wire details.
							</p>
						</div>
						<Link to="/settings" className="text-xs font-semibold text-brand-link hover:underline">
							Configure Brand →
						</Link>
					</div>

					<div className="glass-subtle flex flex-col justify-between gap-4 rounded-[24px] border border-[var(--border-subtle)] p-5">
						<div>
							<div className="flex items-center justify-between">
								<BadgePill label="Step 03" />
								<Icon3D name="savings-target" size={40} />
							</div>
							<h3 className="mt-3 text-sm font-semibold text-foreground">
								Set Monthly Runway Target
							</h3>
							<p className="mt-1 text-xs text-muted-foreground">
								Track your balance and automatic tax reserves.
							</p>
						</div>
						<Link to="/analytics" className="text-xs font-semibold text-brand-link hover:underline">
							Set Runway Goal →
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}

function BadgePill({ label }: { label: string }) {
	return (
		<span className="inline-flex h-6 items-center rounded-full bg-brand-tint px-2.5 text-[11px] font-semibold text-brand-link">
			{label}
		</span>
	);
}

export default function EmptyPage() {
	return <EmptyWorkspaceContent />;
}
