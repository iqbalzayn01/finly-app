import { cn } from "cn";
import { LazyMotion, MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
} from "~/components/ui/drawer";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "~/components/ui/toast";
import { useIsMobile } from "~/hooks/use-mobile";
import { useFinlyActions, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney, type TransactionItem } from "~/lib/finly-data";
import { loadMotionFeatures } from "~/lib/motion-features";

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
	const isMobile = useIsMobile();
	const [displayTransaction, setDisplayTransaction] = useState<TransactionItem | null>(transaction);
	const [noteDraft, setNoteDraft] = useState(transaction?.note ?? "");

	if (transaction && transaction !== displayTransaction) {
		setDisplayTransaction(transaction);
	}

	useEffect(() => {
		if (transaction) {
			setNoteDraft(transaction.note ?? "");
		}
	}, [transaction]);

	const activeTx = transaction ?? displayTransaction;
	if (!activeTx) return null;

	return (
		<LazyMotion features={loadMotionFeatures} strict>
			<MotionConfig reducedMotion="user">
				<Drawer
					open={open}
					onOpenChange={(next) => !next && onClose()}
					swipeDirection={isMobile ? "down" : "right"}
					showSwipeHandle={isMobile}
				>
					<DrawerContent
						className={
							isMobile
								? "max-h-[90dvh]"
								: "mt-8 mr-8 mb-8 ml-0 rounded-tr-[32px] rounded-br-[32px] [--drawer-inset:32px] after:hidden data-[swipe-axis=x]:[--drawer-content-width:calc(100%-4rem)] data-[swipe-axis=x]:sm:[--drawer-content-width:440px]"
						}
					>
						<DrawerHeader
							className={cn(
								"flex flex-row items-center justify-between px-6 text-left",
								isMobile ? "pt-3 pb-3" : "pt-6 pb-2",
							)}
						>
							<DrawerTitle className="type-h3">Transaction Details</DrawerTitle>
							<DrawerDescription className="sr-only">
								Detailed ledger record and receipt inspector
							</DrawerDescription>
							<div className="flex items-center gap-2">
								<StatusPill tone="positive" dot>
									Verified
								</StatusPill>
								<DrawerClose render={<Button variant="secondary" size="xs" />}>Esc</DrawerClose>
							</div>
						</DrawerHeader>

						<div className="flex min-h-0 flex-1 flex-col justify-between gap-5 overflow-y-auto px-6 pb-6">
							<div className="flex flex-col gap-4">
								{/* Hero Well */}
								<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-5">
									<p
										className={cn(
											"type-kpi-hero",
											activeTx.type === "income" ? "text-positive-text" : "text-foreground",
										)}
									>
										{formatMoney(
											activeTx.type === "income" ? activeTx.amount : -activeTx.amount,
											activeWorkspace.currency,
											{ signed: true },
										)}
									</p>
									<p className="mt-1.5 font-semibold text-foreground">{activeTx.title}</p>
									<p className="mt-1 text-xs text-muted-foreground">{activeTx.timestamp}</p>
								</div>

								{/* Metadata List */}
								<div className="glass-subtle flex flex-col divide-y divide-[var(--border-subtle)] rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-4">
									<div className="flex items-center justify-between py-3 text-xs">
										<span className="text-muted-foreground">Category</span>
										<span className="font-semibold text-foreground">{activeTx.category}</span>
									</div>
									<div className="flex items-center justify-between py-3 text-xs">
										<span className="text-muted-foreground">Settlement Account</span>
										<span className="font-semibold text-foreground">{activeTx.account}</span>
									</div>
									{activeTx.invoiceId && (
										<div className="flex items-center justify-between py-3 text-xs">
											<span className="text-muted-foreground">Linked Invoice</span>
											<span className="font-semibold text-brand-link">{activeTx.invoiceId}</span>
										</div>
									)}
									<div className="flex items-center justify-between py-3 text-xs">
										<span className="text-muted-foreground">Tax (Optional)</span>
										<span className="font-semibold text-foreground">
											{activeTx.taxNote ?? "None · Manual"}
										</span>
									</div>
								</div>

								{/* Receipt Attachment */}
								<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-3.5">
									<div className="flex min-w-0 items-center gap-3">
										<Icon3D name="wave-receipt" size={44} />
										<div className="min-w-0">
											<p className="truncate text-xs font-semibold text-foreground">
												{activeTx.receiptName ?? "ledger_receipt_2026.pdf"}
											</p>
											<p className="text-[11px] text-muted-foreground">
												{activeTx.receiptMeta ?? "212 KB · OCR Verified"}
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
												description: activeTx.receiptName ?? "ledger_receipt_2026.pdf",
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
										deleteTransaction(activeTx.id);
										onClose();
									}}
								>
									Delete Entry
								</Button>
								<Button
									className="flex-1"
									onClick={() => {
										updateTransaction(activeTx.id, { note: noteDraft });
										onClose();
									}}
								>
									Edit Entry
								</Button>
							</div>
						</div>
					</DrawerContent>
				</Drawer>
			</MotionConfig>
		</LazyMotion>
	);
}
