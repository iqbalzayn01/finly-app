import { cn } from "cn";
import { useEffect, useState } from "react";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "~/components/ui/sheet";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney, type TransactionItem } from "~/lib/finly-data";

export function TransactionDetailDrawer({
	transaction,
	open,
	onClose,
}: {
	transaction: TransactionItem | null;
	open: boolean;
	onClose: () => void;
}) {
	const { activeWorkspace } = useFinlyWorkspace();
	const { updateTransaction, deleteTransaction } = useFinlyActions();
	const [noteDraft, setNoteDraft] = useState(transaction?.note ?? "");

	useEffect(() => {
		setNoteDraft(transaction?.note ?? "");
	}, [transaction]);

	if (!transaction) return null;

	return (
		<Sheet open={open} onOpenChange={(next) => !next && onClose()}>
			<SheetContent side="right" showCloseButton={false} className="p-0 sm:max-w-[440px]">
				<SheetHeader className="flex flex-row items-center justify-between px-6 pt-6 pb-2">
					<SheetTitle className="type-h3">Transaction Details</SheetTitle>
					<SheetDescription className="sr-only">
						Detailed ledger record and receipt inspector
					</SheetDescription>
					<div className="flex items-center gap-2">
						<StatusPill tone="positive" dot>
							Verified
						</StatusPill>
						<Button variant="secondary" size="xs" onClick={onClose}>
							Esc
						</Button>
					</div>
				</SheetHeader>

				<div className="finly-scrollbar mr-2 flex min-h-0 flex-1 flex-col justify-between gap-5 overflow-y-auto pr-2.5 pb-6 pl-6">
					<div className="flex flex-col gap-4">
						{/* Hero Well */}
						<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-5">
							<p
								className={cn(
									"type-kpi-hero",
									transaction.type === "income" ? "text-positive-text" : "text-foreground",
								)}
							>
								{formatMoney(
									transaction.type === "income" ? transaction.amount : -transaction.amount,
									activeWorkspace.currency,
									{ signed: true },
								)}
							</p>
							<p className="mt-1.5 font-semibold text-foreground">{transaction.title}</p>
							<p className="mt-1 text-xs text-muted-foreground">{transaction.timestamp}</p>
						</div>

						{/* Metadata List */}
						<div className="glass-subtle flex flex-col divide-y divide-[var(--border-subtle)] rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4">
							<div className="flex items-center justify-between py-3 text-xs">
								<span className="text-muted-foreground">Category</span>
								<span className="font-semibold text-foreground">{transaction.category}</span>
							</div>
							<div className="flex items-center justify-between py-3 text-xs">
								<span className="text-muted-foreground">Settlement Account</span>
								<span className="font-semibold text-foreground">{transaction.account}</span>
							</div>
							{transaction.invoiceId && (
								<div className="flex items-center justify-between py-3 text-xs">
									<span className="text-muted-foreground">Linked Invoice</span>
									<span className="font-semibold text-brand-link">{transaction.invoiceId}</span>
								</div>
							)}
							{transaction.vatReserve && (
								<div className="flex items-center justify-between py-3 text-xs">
									<span className="text-muted-foreground">VAT Reserve (11%)</span>
									<span className="font-semibold text-positive-text">{transaction.vatReserve}</span>
								</div>
							)}
						</div>

						{/* Receipt Attachment */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-3.5">
							<div className="flex min-w-0 items-center gap-3">
								<Icon3D name="wave-receipt" size={44} />
								<div className="min-w-0">
									<p className="truncate text-xs font-semibold text-foreground">
										{transaction.receiptName ?? "ledger_receipt_2026.pdf"}
									</p>
									<p className="text-[11px] text-muted-foreground">
										{transaction.receiptMeta ?? "212 KB · OCR Verified"}
									</p>
								</div>
							</div>
							<Button
								variant="outline"
								size="icon-sm"
								aria-label="Download receipt PDF"
								onClick={() =>
									toast.add({
										title: "Receipt downloaded",
										description: transaction.receiptName ?? "ledger_receipt_2026.pdf",
										type: "success",
									})
								}
							>
								<MaterialSymbol name="download" size={16} />
							</Button>
						</div>

						{/* Ledger Note */}
						<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<label
								htmlFor="tx-detail-note"
								className="block text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
							>
								LEDGER NOTE
							</label>
							<Textarea
								id="tx-detail-note"
								rows={3}
								value={noteDraft}
								onChange={(e) => setNoteDraft(e.target.value)}
								className="mt-1.5 min-h-[66px] border-0 bg-transparent p-0 text-xs leading-relaxed text-foreground focus-visible:border-0"
							/>
						</div>
					</div>

					<div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
						<Button
							variant="outline"
							className="flex-1"
							onClick={() => {
								deleteTransaction(transaction.id);
								onClose();
							}}
						>
							Delete Entry
						</Button>
						<Button
							className="flex-1"
							onClick={() => {
								updateTransaction(transaction.id, { note: noteDraft });
								onClose();
							}}
						>
							Edit Entry
						</Button>
					</div>
				</div>
			</SheetContent>
		</Sheet>
	);
}
