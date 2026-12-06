import { cn } from "cn";
import {
	ArrowDownLeftIcon,
	ArrowUpRightIcon,
	BellIcon,
	CheckIcon,
	ChevronDownIcon,
	DownloadIcon,
	PlusIcon,
	SparklesIcon,
	UploadCloudIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon3D, StatusPill } from "~/components/finly/brand";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from "~/components/ui/dialog";
import {
	Drawer,
	DrawerClose,
	DrawerContent,
	DrawerDescription,
	DrawerHeader,
	DrawerTitle,
} from "~/components/ui/drawer";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "~/components/ui/select";
import { Separator } from "~/components/ui/separator";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "~/components/ui/sheet";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "~/components/ui/toast";
import { useFinly } from "~/lib/finly-context";
import {
	type ClientItem,
	CURRENCY_OPTIONS,
	type CurrencyCode,
	formatMoney,
	type PaymentMethod,
	type TransactionItem,
	type TransactionType,
	type WorkspaceRole,
} from "~/lib/finly-data";

export function useIsMobile() {
	const [isMobile, setIsMobile] = useState(false);
	useEffect(() => {
		const mql = window.matchMedia("(max-width: 639px)");
		setIsMobile(mql.matches);
		const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
		mql.addEventListener("change", onChange);
		return () => mql.removeEventListener("change", onChange);
	}, []);
	return isMobile;
}

const ACCOUNT_OPTIONS = [
	{ label: "Wise USD (···· 9104)", value: "Wise USD (···· 9104)" },
	{ label: "BCA Checking (···· 4821)", value: "BCA Checking (···· 4821)" },
];

export function QuickEntryDrawer() {
	const { quickEntryOpen, closeQuickEntry, editingTransaction, addTransaction, updateTransaction } =
		useFinly();
	const isMobile = useIsMobile();

	const [txType, setTxType] = useState<TransactionType>("income");
	const [amountStr, setAmountStr] = useState("4800.00");
	const [title, setTitle] = useState("Northstar Studio — Q4 Product Retainer");
	const [category, setCategory] = useState("Client Retainer");
	const [date, setDate] = useState("Nov 24, 2026");
	const [method, setMethod] = useState<PaymentMethod>("Bank Transfer");
	const [account, setAccount] = useState("Wise USD (···· 9104)");
	const [invoiceId, setInvoiceId] = useState("#FNL-2026-084");
	const [note, setNote] = useState(
		"Quarterly design systems retainer — Milestone 1 settled via Wise international wire. Receipt archived for Q4 tax filing.",
	);
	const [recurring, setRecurring] = useState(true);
	const [receiptAttached, setReceiptAttached] = useState(false);

	useEffect(() => {
		if (!quickEntryOpen) return;
		if (editingTransaction) {
			setTxType(editingTransaction.type);
			setAmountStr(editingTransaction.amount.toFixed(2));
			setTitle(editingTransaction.title);
			setCategory(editingTransaction.category);
			setDate(editingTransaction.date);
			setMethod(editingTransaction.method);
			setAccount(editingTransaction.account);
			setInvoiceId(editingTransaction.invoiceId ?? "");
			setNote(editingTransaction.note ?? "");
			setRecurring(Boolean(editingTransaction.recurring));
			setReceiptAttached(Boolean(editingTransaction.receiptName));
		} else {
			setTxType("income");
			setAmountStr("4800.00");
			setTitle("Northstar Studio — Q4 Product Retainer");
			setCategory("Client Retainer");
			setDate("Nov 24, 2026");
			setMethod("Bank Transfer");
			setAccount("Wise USD (···· 9104)");
			setInvoiceId("#FNL-2026-084");
			setNote(
				"Quarterly design systems retainer — Milestone 1 settled via Wise international wire. Receipt archived for Q4 tax filing.",
			);
			setRecurring(true);
			setReceiptAttached(false);
		}
	}, [quickEntryOpen, editingTransaction]);

	const numericAmount = Number.parseFloat(amountStr.replace(/[^0-9.]/g, "")) || 0;
	const vatPreview = (numericAmount * 0.11).toFixed(2);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (editingTransaction) {
			updateTransaction(editingTransaction.id, {
				type: txType,
				amount: numericAmount,
				title,
				category,
				date,
				shortDate: date.replace(", 2026", ""),
				method,
				account,
				invoiceId: invoiceId || undefined,
				note,
				recurring: recurring ? "Monthly" : undefined,
			});
		} else {
			addTransaction({
				type: txType,
				amount: numericAmount,
				title,
				category,
				date,
				method,
				account,
				invoiceId: invoiceId || undefined,
				note,
				recurring,
			});
		}
		closeQuickEntry();
	};

	const formBody = (
		<form
			onSubmit={handleSubmit}
			className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto px-6 pb-6"
		>
			<div className="flex flex-col gap-4">
				{/* Segmented Type Pill */}
				<div
					role="tablist"
					aria-label="Transaction type"
					className="glass-subtle inline-flex w-fit items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1"
				>
					{(["expense", "income"] as TransactionType[]).map((kind) => {
						const active = txType === kind;
						return (
							<button
								key={kind}
								type="button"
								role="tab"
								aria-selected={active}
								onClick={() => setTxType(kind)}
								className={cn(
									"relative rounded-full px-5 py-2 text-[13px] font-semibold capitalize transition-colors",
									active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
								)}
							>
								{active && (
									<motion.span
										layoutId="quick-entry-type-pill"
										className="glass-elevated absolute inset-0 rounded-full"
										transition={{ type: "spring", stiffness: 460, damping: 32 }}
									/>
								)}
								<span className="relative z-10">{kind}</span>
							</button>
						);
					})}
				</div>

				{/* Hero Numeric Input Well */}
				<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
					<label
						htmlFor="qe-amount"
						className="block text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
					>
						AMOUNT (USD)
					</label>
					<div className="mt-1 flex items-center gap-1.5">
						<span className="type-kpi-hero text-muted-foreground">$</span>
						<input
							id="qe-amount"
							type="text"
							inputMode="decimal"
							value={amountStr}
							onChange={(e) => setAmountStr(e.target.value)}
							className="type-kpi-hero w-full bg-transparent text-foreground outline-none"
						/>
					</div>
				</div>

				<FieldGroup className="gap-3.5">
					<Field>
						<FieldLabel htmlFor="qe-title">Description</FieldLabel>
						<Input
							id="qe-title"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							placeholder="Client retainer or expense description"
							required
						/>
					</Field>

					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<Field>
							<FieldLabel htmlFor="qe-category">Category</FieldLabel>
							<Input
								id="qe-category"
								value={category}
								onChange={(e) => setCategory(e.target.value)}
								placeholder="Client Retainer"
							/>
						</Field>
						<Field>
							<FieldLabel htmlFor="qe-date">Date</FieldLabel>
							<Input
								id="qe-date"
								value={date}
								onChange={(e) => setDate(e.target.value)}
								placeholder="Nov 24, 2026"
							/>
						</Field>
					</div>

					{/* Payment Method Chips */}
					<div className="flex flex-col gap-1.5">
						<span className="text-xs font-medium text-muted-foreground">Payment Method</span>
						<div className="flex flex-wrap gap-2">
							{(["Bank Transfer", "Card", "E-Wallet"] as PaymentMethod[]).map((m) => {
								const selected = method === m;
								return (
									<button
										key={m}
										type="button"
										onClick={() => setMethod(m)}
										className={cn(
											"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all",
											selected
												? "border-primary bg-brand-tint text-brand-link"
												: "glass-subtle border-[var(--border-input-default)] text-muted-foreground hover:border-[var(--border-input-hover)] hover:text-foreground",
										)}
									>
										{m}
									</button>
								);
							})}
						</div>
					</div>

					{/* Account & Linked Invoice */}
					<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<Field>
							<FieldLabel>Settlement Account</FieldLabel>
							<Select
								items={ACCOUNT_OPTIONS}
								value={account}
								onValueChange={(val) => val && setAccount(val)}
							>
								<SelectTrigger className="h-12 w-full rounded-[var(--radius-input)] px-3.5 text-left font-normal">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{ACCOUNT_OPTIONS.map((opt) => (
											<SelectItem key={opt.value} value={opt.value}>
												{opt.label}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
						</Field>
						<Field>
							<FieldLabel htmlFor="qe-invoice">Linked Invoice</FieldLabel>
							<Input
								id="qe-invoice"
								value={invoiceId}
								onChange={(e) => setInvoiceId(e.target.value)}
								placeholder="#FNL-2026-084"
							/>
						</Field>
					</div>
				</FieldGroup>

				{/* OCR Receipt Dropzone */}
				<button
					type="button"
					onClick={() => {
						setReceiptAttached(true);
						toast.add({
							title: "Receipt scanned via OCR",
							description: "Matched merchant, 11% VAT & Nov 24, 2026.",
							type: "success",
						});
					}}
					className="glass-subtle flex w-full items-center gap-3.5 rounded-[var(--radius-well)] border border-dashed border-[var(--border-input-error)]/60 p-3.5 text-left transition-colors hover:border-[var(--border-input-hover)]"
				>
					<Icon3D name="wave-receipt" size={44} />
					<div className="min-w-0 flex-1">
						<p className="text-xs font-semibold text-foreground">
							{receiptAttached
								? "retainer_q4_receipt.pdf · OCR Verified"
								: "Drop receipt PDF / JPG or tap to scan"}
						</p>
						<p className="text-[11px] text-muted-foreground">
							Auto-scans merchant, VAT &amp; date · Max 10MB
						</p>
					</div>
					<UploadCloudIcon className="size-4 shrink-0 text-muted-foreground" />
				</button>

				{/* Recurring Retainer & VAT Reserve Card */}
				<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-3.5">
					<div className="flex items-center gap-3">
						<Icon3D name="profit-pouch" size={40} />
						<div>
							<p className="text-xs font-semibold text-foreground">Recurring Retainer Entry</p>
							<p className="text-[11px] text-muted-foreground tabular-nums">
								VAT Reserve (11%) · ${vatPreview}
							</p>
						</div>
					</div>
					<button
						type="button"
						onClick={() => setRecurring((r) => !r)}
						className={cn(
							"rounded-full px-3 py-1 text-xs font-semibold transition-colors",
							recurring
								? "bg-positive-glass text-positive-text"
								: "bg-neutral-glass text-muted-foreground",
						)}
					>
						{recurring ? "Monthly" : "One-time"}
					</button>
				</div>

				{/* Ledger Note */}
				<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-3.5">
					<label
						htmlFor="qe-note"
						className="mb-1.5 block text-[11px] font-semibold tracking-wider text-muted-foreground uppercase"
					>
						LEDGER NOTE
					</label>
					<Textarea
						id="qe-note"
						value={note}
						onChange={(e) => setNote(e.target.value)}
						className="min-h-16 border-0 bg-transparent p-0 text-xs focus-visible:border-0"
					/>
				</div>
			</div>

			{/* Footer Actions */}
			<div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
				<Button type="button" variant="outline" className="flex-1" onClick={closeQuickEntry}>
					Cancel
				</Button>
				<Button type="submit" className="flex-1">
					{editingTransaction ? "Update Entry" : "Save Entry"}
				</Button>
			</div>
		</form>
	);

	if (isMobile) {
		return (
			<Drawer
				open={quickEntryOpen}
				onOpenChange={(open) => !open && closeQuickEntry()}
				showSwipeHandle
			>
				<DrawerContent className="max-h-[90dvh]">
					<DrawerHeader className="flex flex-row items-center justify-between px-6 pt-3 pb-3 text-left">
						<div>
							<DrawerTitle className="type-h3">
								{editingTransaction ? "Edit Transaction" : "New Transaction"}
							</DrawerTitle>
							<DrawerDescription className="sr-only">
								Record or update a Finly income or expense entry.
							</DrawerDescription>
						</div>
						<DrawerClose render={<Button variant="secondary" size="xs" />}>Esc</DrawerClose>
					</DrawerHeader>
					{formBody}
				</DrawerContent>
			</Drawer>
		);
	}

	return (
		<Sheet open={quickEntryOpen} onOpenChange={(open) => !open && closeQuickEntry()}>
			<SheetContent side="right" showCloseButton={false} className="p-0 sm:max-w-[460px]">
				<SheetHeader className="flex flex-row items-center justify-between px-6 pt-6 pb-2">
					<div>
						<SheetTitle className="type-h3">
							{editingTransaction ? "Edit Transaction" : "New Transaction"}
						</SheetTitle>
						<SheetDescription className="sr-only">
							Record or update a Finly income or expense entry.
						</SheetDescription>
					</div>
					<Button variant="secondary" size="xs" onClick={closeQuickEntry}>
						Esc
					</Button>
				</SheetHeader>
				{formBody}
			</SheetContent>
		</Sheet>
	);
}

export function TransactionDetailDrawer({
	transaction,
	open,
	onClose,
}: {
	transaction: TransactionItem | null;
	open: boolean;
	onClose: () => void;
}) {
	const { activeWorkspace, openQuickEntry, deleteTransaction } = useFinly();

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

				<div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto px-6 pb-6">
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
								<DownloadIcon />
							</Button>
						</div>

						{/* Ledger Note */}
						<div className="glass-subtle rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
								LEDGER NOTE
							</p>
							<p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
								{transaction.note ?? "Verified workspace entry."}
							</p>
						</div>
					</div>

					<div className="flex items-center gap-3 border-t border-[var(--border-subtle)] pt-4">
						<Button
							variant="destructive"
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
								onClose();
								openQuickEntry(transaction);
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

export function ClientDetailDrawer({
	client,
	open,
	onClose,
}: {
	client: ClientItem | null;
	open: boolean;
	onClose: () => void;
}) {
	const { activeWorkspace, sendInvoiceReminders } = useFinly();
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

				<div className="flex flex-1 flex-col justify-between gap-5 overflow-y-auto px-6 pb-6">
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

export function NotificationsControl({ buttonSize = "icon" }: { buttonSize?: "icon" | "icon-lg" }) {
	const { notifications, unreadCount, markAllNotificationsRead } = useFinly();
	const isMobile = useIsMobile();
	const [open, setOpen] = useState(false);
	const [tab, setTab] = useState<"All" | "Invoices" | "Cashflow">("All");

	const filtered = notifications.filter((n) => (tab === "All" ? true : n.category === tab));

	const body = (
		<div className="flex flex-col gap-3">
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-2">
					<h3 className="font-heading text-sm font-semibold text-foreground">Notifications</h3>
					{unreadCount > 0 && <Badge variant="positive">{unreadCount} New</Badge>}
				</div>
				<button
					type="button"
					onClick={markAllNotificationsRead}
					className="text-xs font-semibold text-brand-link hover:underline"
				>
					Mark all read
				</button>
			</div>

			{/* Filter Tabs */}
			<div className="glass-subtle inline-flex w-full items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
				{(["All", "Invoices", "Cashflow"] as const).map((t) => {
					const count =
						t === "All"
							? notifications.length
							: notifications.filter((n) => n.category === t).length;
					const active = tab === t;
					return (
						<button
							key={t}
							type="button"
							onClick={() => setTab(t)}
							className={cn(
								"flex-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
								active
									? "glass-elevated text-foreground"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							{t} ({count})
						</button>
					);
				})}
			</div>

			{/* Notification Items */}
			<div className="flex flex-col gap-2">
				{filtered.map((item) => (
					<div
						key={item.id}
						className="glass-subtle flex items-start justify-between gap-3 rounded-[16px] border border-[var(--border-subtle)] p-3"
					>
						<div className="flex min-w-0 items-start gap-2.5">
							<span
								className={cn(
									"mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full",
									item.kind === "inflow"
										? "bg-positive-glass text-positive-text"
										: "bg-neutral-glass text-foreground",
								)}
							>
								{item.kind === "inflow" ? (
									<ArrowUpRightIcon className="size-3.5" />
								) : item.kind === "alert" ? (
									<ArrowDownLeftIcon className="size-3.5" />
								) : (
									<CheckIcon className="size-3.5" />
								)}
							</span>
							<div className="min-w-0">
								<p className="text-xs font-semibold text-foreground">{item.title}</p>
								<p className="mt-0.5 text-[11px] text-muted-foreground">{item.description}</p>
								<p className="mt-1 text-[11px] text-[var(--text-muted)]">{item.meta}</p>
							</div>
						</div>
						{item.unread && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />}
					</div>
				))}
			</div>

			<Separator />

			<div className="flex items-center justify-between text-xs">
				<Link
					to="/settings"
					onClick={() => setOpen(false)}
					className="font-medium text-muted-foreground hover:text-foreground"
				>
					Notification rules
				</Link>
				<Link
					to="/transactions"
					onClick={() => setOpen(false)}
					className="font-semibold text-brand-link hover:underline"
				>
					View all activity →
				</Link>
			</div>
		</div>
	);

	const triggerButton = (
		<Button
			variant="outline"
			size={buttonSize}
			aria-label="Open notifications"
			className="relative rounded-full"
			onClick={isMobile ? () => setOpen(true) : undefined}
		>
			<BellIcon />
			{unreadCount > 0 && (
				<span
					aria-hidden="true"
					className="absolute top-2 right-2 size-2 rounded-full bg-primary ring-2 ring-background"
				/>
			)}
		</Button>
	);

	if (isMobile) {
		return (
			<>
				{triggerButton}
				<Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
					<DrawerContent className="px-5 pt-2 pb-6">
						<DrawerHeader className="sr-only">
							<DrawerTitle>Notifications</DrawerTitle>
							<DrawerDescription>Recent invoice and cashflow alerts</DrawerDescription>
						</DrawerHeader>
						{body}
					</DrawerContent>
				</Drawer>
			</>
		);
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger render={triggerButton} />
			<PopoverContent align="end" sideOffset={10} className="w-[370px] p-4">
				{body}
			</PopoverContent>
		</Popover>
	);
}

export function UpgradeProModal() {
	const { upgradeModalOpen, setUpgradeModalOpen } = useFinly();
	const [yearly, setYearly] = useState(true);

	const proPrice = yearly ? "$19" : "$24";
	const teamPrice = yearly ? "$39" : "$49";

	return (
		<Dialog open={upgradeModalOpen} onOpenChange={setUpgradeModalOpen}>
			<DialogContent
				showCloseButton={false}
				className="max-h-[92dvh] overflow-y-auto sm:max-w-[820px]"
			>
				<DialogHeader className="flex flex-row items-start justify-between gap-4">
					<div>
						<Badge variant="positive">PRO PLAN</Badge>
						<DialogTitle className="mt-2 type-h2 text-foreground">
							Upgrade your Finly workspace
						</DialogTitle>
						<DialogDescription className="mt-1">
							Get cashflow forecasts, unlimited bank sync, and automatic tax reserves.
						</DialogDescription>
					</div>
					<DialogClose render={<Button variant="secondary" size="xs" />}>Esc</DialogClose>
				</DialogHeader>

				{/* Cadence Toggle */}
				<div className="flex justify-center">
					<div className="glass-subtle inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
						<button
							type="button"
							onClick={() => setYearly(false)}
							className={cn(
								"rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
								!yearly ? "glass-elevated text-foreground" : "text-muted-foreground",
							)}
						>
							Monthly
						</button>
						<button
							type="button"
							onClick={() => setYearly(true)}
							className={cn(
								"rounded-full px-4 py-1.5 text-xs font-semibold transition-colors",
								yearly ? "glass-elevated text-foreground" : "text-muted-foreground",
							)}
						>
							Yearly · Save 20%
						</button>
					</div>
				</div>

				{/* 3 Plan Cards */}
				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					{/* Starter */}
					<div className="glass-subtle flex flex-col justify-between gap-5 rounded-[24px] border border-[var(--border-subtle)] p-5">
						<div>
							<div className="flex items-center justify-between">
								<h4 className="type-h3 text-foreground">Starter</h4>
								<Badge variant="neutral">Active</Badge>
							</div>
							<div className="mt-3 flex items-baseline gap-1">
								<span className="type-kpi-hero text-foreground">$0</span>
								<span className="text-xs text-muted-foreground">/ month</span>
							</div>
							<ul className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground">
								<li>• 1 workspace &amp; CSV ledger</li>
								<li>• Up to 10 invoices / month</li>
								<li>• Standard 12-month cashflow</li>
								<li>• Offline backup</li>
							</ul>
						</div>
						<Button variant="secondary" disabled className="w-full">
							Current Plan
						</Button>
					</div>

					{/* Finly Pro */}
					<div className="glass-elevated glass-rim relative flex flex-col justify-between gap-5 rounded-[24px] border border-primary/30 bg-brand-tint/40 p-5">
						<div>
							<div className="flex items-center justify-between gap-2">
								<h4 className="type-h3 text-foreground">Finly Pro</h4>
								<Icon3D name="growth-rocket" size={40} />
							</div>
							<div className="mt-2 flex items-baseline gap-1">
								<span className="type-kpi-hero text-foreground">{proPrice}</span>
								<span className="text-xs text-muted-foreground">
									/ mo · {yearly ? "billed yearly" : "billed monthly"}
								</span>
							</div>
							<ul className="mt-4 flex flex-col gap-2 text-xs text-foreground">
								<li>• Unlimited live bank feeds</li>
								<li>• Smart insights &amp; runway</li>
								<li>• Auto 11% tax reserve</li>
								<li>• Unlimited invoices &amp; links</li>
							</ul>
						</div>
						<Button
							className="w-full"
							onClick={() => {
								setUpgradeModalOpen(false);
								toast.add({
									title: "14-day Finly Pro trial activated",
									description: "Cashflow forecasts and unlimited bank feeds unlocked.",
									type: "success",
								});
							}}
						>
							Upgrade to Pro →
						</Button>
					</div>

					{/* Studio Team */}
					<div className="glass-subtle flex flex-col justify-between gap-5 rounded-[24px] border border-[var(--border-subtle)] p-5">
						<div>
							<h4 className="type-h3 text-foreground">Studio Team</h4>
							<div className="mt-3 flex items-baseline gap-1">
								<span className="type-kpi-hero text-foreground">{teamPrice}</span>
								<span className="text-xs text-muted-foreground">/ mo · up to 5 seats</span>
							</div>
							<ul className="mt-4 flex flex-col gap-2 text-xs text-muted-foreground">
								<li>• Everything in Finly Pro</li>
								<li>• Up to 5 studio members</li>
								<li>• Read-only bookkeeper portal</li>
								<li>• Multi-currency sync</li>
							</ul>
						</div>
						<Button
							variant="outline"
							className="w-full"
							onClick={() => {
								setUpgradeModalOpen(false);
								toast.add({
									title: "Studio Team trial started",
									description: "Invite up to 5 collaborators from Settings.",
									type: "success",
								});
							}}
						>
							Start Studio Trial
						</Button>
					</div>
				</div>

				<p className="text-center text-xs text-muted-foreground">
					14-day free trial · Cancel anytime · Offline backup included
				</p>
			</DialogContent>
		</Dialog>
	);
}

export function WorkspaceSwitcherControl({
	variant = "header",
}: {
	variant?: "header" | "sidebar";
}) {
	const { workspaces, activeWorkspace, setActiveWorkspaceId, createWorkspace } = useFinly();
	const [open, setOpen] = useState(false);
	const [creating, setCreating] = useState(false);
	const [newName, setNewName] = useState("");
	const [newRole, setNewRole] = useState<WorkspaceRole>("Freelancer");
	const [newCurrency, setNewCurrency] = useState<CurrencyCode>("USD");

	const trigger =
		variant === "sidebar" ? (
			<button
				type="button"
				className="glass-subtle flex w-full items-center justify-between gap-2.5 rounded-full border border-[var(--border-subtle)] p-2 pr-3 text-left transition-colors hover:bg-glass-elevated"
			>
				<div className="flex min-w-0 items-center gap-2.5">
					<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-xs font-semibold text-brand-link">
						NP
					</span>
					<div className="min-w-0">
						<p className="truncate text-xs font-semibold text-foreground">Nadia Putri</p>
						<p className="truncate text-[11px] text-muted-foreground">{activeWorkspace.name}</p>
					</div>
				</div>
				<ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
			</button>
		) : (
			<button
				type="button"
				className="glass-elevated glass-rim inline-flex h-[42px] items-center gap-2.5 rounded-full pr-3.5 pl-2 text-left transition-colors hover:bg-glass-popover"
			>
				<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[11px] font-semibold text-brand-link">
					{activeWorkspace.initials}
				</span>
				<span className="hidden max-w-[200px] truncate text-[13px] font-semibold text-foreground sm:inline">
					{activeWorkspace.subtitle}
				</span>
				<ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground" />
			</button>
		);

	return (
		<Popover
			open={open}
			onOpenChange={(next) => {
				setOpen(next);
				if (!next) setCreating(false);
			}}
		>
			<PopoverTrigger render={trigger} />
			<PopoverContent
				align={variant === "sidebar" ? "start" : "end"}
				side={variant === "sidebar" ? "top" : "bottom"}
				sideOffset={10}
				className="w-[304px] p-4"
			>
				<p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					SWITCH WORKSPACE
				</p>

				<div className="flex flex-col gap-1.5">
					{workspaces.map((ws) => {
						const active = ws.id === activeWorkspace.id;
						return (
							<button
								key={ws.id}
								type="button"
								onClick={() => {
									setActiveWorkspaceId(ws.id);
									setOpen(false);
								}}
								className={cn(
									"flex w-full items-center justify-between gap-3 rounded-[16px] px-3 py-2.5 text-left transition-colors",
									active ? "bg-brand-tint" : "hover:bg-glass-subtle",
								)}
							>
								<div className="flex min-w-0 items-center gap-2.5">
									<span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-glass-elevated text-xs font-semibold text-foreground">
										{ws.initials}
									</span>
									<div className="min-w-0">
										<p className="truncate text-xs font-semibold text-foreground">{ws.name}</p>
										<p className="truncate text-[11px] text-muted-foreground">{ws.planBadge}</p>
									</div>
								</div>
								{active && <CheckIcon className="size-4 shrink-0 text-brand-link" />}
							</button>
						);
					})}
				</div>

				<Separator />

				{!creating ? (
					<button
						type="button"
						onClick={() => setCreating(true)}
						className="flex items-center gap-2 text-xs font-semibold text-brand-link hover:underline"
					>
						<PlusIcon className="size-3.5" />
						Create New Workspace
					</button>
				) : (
					<form
						onSubmit={(e) => {
							e.preventDefault();
							createWorkspace(newName || "Studio Two", newRole, newCurrency);
							setNewName("");
							setCreating(false);
							setOpen(false);
						}}
						className="flex flex-col gap-2.5"
					>
						<Input
							value={newName}
							onChange={(e) => setNewName(e.target.value)}
							placeholder="Workspace name"
							className="h-9 rounded-[12px] px-3 text-xs"
							required
						/>
						<div className="flex gap-1.5">
							{(["Personal", "Freelancer", "Studio / UMKM"] as WorkspaceRole[]).map((role) => (
								<button
									key={role}
									type="button"
									onClick={() => setNewRole(role)}
									className={cn(
										"flex-1 rounded-full px-2 py-1 text-[11px] font-semibold",
										newRole === role
											? "bg-primary text-primary-foreground"
											: "glass-subtle text-muted-foreground",
									)}
								>
									{role.split(" ")[0]}
								</button>
							))}
						</div>
						<div className="flex gap-1.5">
							{CURRENCY_OPTIONS.map((c) => (
								<button
									key={c.code}
									type="button"
									onClick={() => setNewCurrency(c.code)}
									className={cn(
										"flex-1 rounded-full px-2 py-1 text-[11px] font-semibold",
										newCurrency === c.code
											? "bg-brand-tint text-brand-link"
											: "glass-subtle text-muted-foreground",
									)}
								>
									{c.code}
								</button>
							))}
						</div>
						<div className="flex gap-2">
							<Button
								type="button"
								variant="ghost"
								size="xs"
								className="flex-1"
								onClick={() => setCreating(false)}
							>
								Cancel
							</Button>
							<Button type="submit" size="xs" className="flex-1">
								Create
							</Button>
						</div>
					</form>
				)}
			</PopoverContent>
		</Popover>
	);
}

export function QuickDemoStateMenu() {
	const { emptyMode, setEmptyMode } = useFinly();
	const navigate = useNavigate();

	return (
		<Popover>
			<PopoverTrigger
				render={<Button variant="outline" size="icon" aria-label="Workspace view states" />}
			>
				<SparklesIcon />
			</PopoverTrigger>
			<PopoverContent align="end" className="w-60 p-3">
				<p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
					FINLY STATES &amp; FLOWS
				</p>
				<div className="flex flex-col gap-1">
					<button
						type="button"
						onClick={() => {
							setEmptyMode(!emptyMode);
							navigate("/");
						}}
						className="flex items-center justify-between rounded-[12px] px-3 py-2 text-xs font-medium text-foreground hover:bg-glass-subtle"
					>
						<span>{emptyMode ? "Restore Demo Data" : "Preview Empty State (09)"}</span>
					</button>
					<Link
						to="/sync"
						className="rounded-[12px] px-3 py-2 text-xs font-medium text-foreground hover:bg-glass-subtle"
					>
						Bank Sync Recovery (10)
					</Link>
					<Link
						to="/auth/sign-in"
						className="rounded-[12px] px-3 py-2 text-xs font-medium text-foreground hover:bg-glass-subtle"
					>
						Auth Flow: Sign In (01)
					</Link>
					<Link
						to="/auth/sign-up"
						className="rounded-[12px] px-3 py-2 text-xs font-medium text-foreground hover:bg-glass-subtle"
					>
						Auth Flow: Sign Up (02)
					</Link>
					<Link
						to="/auth/onboarding"
						className="rounded-[12px] px-3 py-2 text-xs font-medium text-foreground hover:bg-glass-subtle"
					>
						Role &amp; Currency Setup (05)
					</Link>
				</div>
			</PopoverContent>
		</Popover>
	);
}
