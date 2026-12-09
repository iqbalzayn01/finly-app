import { useNavigate } from "react-router";
import { StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "~/components/ui/sheet";
import { useFinlyActions, useFinlyWorkspace } from "~/lib/finly-context";
import { type ClientItem, formatMoney } from "~/lib/finly-data";

export function ClientDetailDrawer({
	client,
	open,
	onClose,
}: {
	client: ClientItem | null;
	open: boolean;
	onClose: () => void;
}) {
	const { activeWorkspace } = useFinlyWorkspace();
	const { sendInvoiceReminders } = useFinlyActions();
	const navigate = useNavigate();

	if (!client) return null;

	return (
		<Sheet open={open} onOpenChange={(next) => !next && onClose()}>
			<SheetContent side="right" showCloseButton={false} className="p-0 sm:max-w-[440px]">
				<SheetHeader className="flex flex-row items-center justify-between gap-3 px-6 pt-6 pb-2">
					<div className="flex min-w-0 items-center gap-3">
						<div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-tint font-heading text-sm font-semibold text-brand-link">
							{client.initials}
						</div>
						<div className="min-w-0">
							<SheetTitle className="truncate type-h3">{client.name}</SheetTitle>
							<SheetDescription className="truncate text-xs">{client.email}</SheetDescription>
						</div>
					</div>
					<Button variant="secondary" size="xs" onClick={onClose}>
						Esc
					</Button>
				</SheetHeader>

				<div className="finly-scrollbar mr-2 flex min-h-0 flex-1 flex-col justify-between gap-5 overflow-y-auto pr-2.5 pb-6 pl-6">
					<div className="flex flex-col gap-4">
						<div className="flex flex-wrap gap-2">
							<StatusPill tone="positive" dot>
								{client.badgeLabel}
							</StatusPill>
							<StatusPill tone="neutral">{client.taxProfile.split(" (")[0]}</StatusPill>
						</div>

						<div className="grid grid-cols-2 gap-3">
							<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
								<p className="text-xs text-muted-foreground">Lifetime Value</p>
								<p className="mt-1 font-heading text-xl font-semibold text-foreground tabular-nums">
									{formatMoney(client.ltv, activeWorkspace.currency, { decimals: 0 })}
								</p>
								<p className="mt-0.5 text-[11px] font-semibold text-positive-text">+18.4% YoY</p>
							</div>
							<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
								<p className="text-xs text-muted-foreground">Avg. Settlement</p>
								<p className="mt-1 font-heading text-xl font-semibold text-foreground tabular-nums">
									{client.avgSettlement}
								</p>
								<p className="mt-0.5 text-[11px] text-muted-foreground">{client.onTimeRate}</p>
							</div>
						</div>

						<div>
							<p className="mb-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
								RECENT INVOICES
							</p>
							<div className="flex flex-col gap-2">
								{client.recentInvoices.length === 0 ? (
									<div className="glass-subtle rounded-[16px] p-3.5 text-xs text-muted-foreground">
										No invoices issued yet for this client.
									</div>
								) : (
									client.recentInvoices.map((inv) => (
										<div
											key={inv.number}
											className="glass-subtle flex items-center justify-between gap-3 rounded-[16px] border border-[var(--border-subtle)] px-4 py-3"
										>
											<div>
												<p className="text-xs font-semibold text-foreground">{inv.number}</p>
												<p className="text-[11px] text-muted-foreground">{inv.dateLabel}</p>
											</div>
											<div className="flex items-center gap-2.5">
												<StatusPill tone={inv.status === "paid" ? "positive" : "neutral"} dot>
													{inv.status.charAt(0).toUpperCase() + inv.status.slice(1)}
												</StatusPill>
												<span className="type-table-amount text-foreground">
													{formatMoney(inv.amount, activeWorkspace.currency)}
												</span>
											</div>
										</div>
									))
								)}
							</div>
						</div>

						<div className="glass-subtle flex flex-col divide-y divide-[var(--border-subtle)] rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4">
							<div className="flex items-center justify-between py-3 text-xs">
								<span className="text-muted-foreground">Payment Terms</span>
								<span className="font-semibold text-foreground">{client.paymentTerms}</span>
							</div>
							<div className="flex items-center justify-between py-3 text-xs">
								<span className="text-muted-foreground">Tax Profile</span>
								<span className="font-semibold text-foreground">{client.taxProfile}</span>
							</div>
							<div className="flex items-center justify-between py-3 text-xs">
								<span className="text-muted-foreground">Auto-Reminders</span>
								<span className="font-semibold text-foreground">{client.autoReminders}</span>
							</div>
						</div>
					</div>

					<div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
						<Button
							variant="outline"
							className="flex-1"
							onClick={() => {
								sendInvoiceReminders();
								onClose();
							}}
						>
							Send Reminder
						</Button>
						<Button
							className="flex-1"
							onClick={() => {
								onClose();
								navigate("/invoices/builder");
							}}
						>
							+ New Invoice
						</Button>
					</div>
				</div>
			</SheetContent>
		</Sheet>
	);
}
