import { cn } from "cn";
import { LazyMotion, MotionConfig } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useMemo, useState } from "react";
import { Icon3D } from "~/components/brand";
import { Button } from "~/components/ui/button";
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
import { MaterialSymbol } from "~/components/ui/material-symbol";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "~/components/ui/select";
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetHeader,
	SheetTitle,
} from "~/components/ui/sheet";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "~/components/ui/toast";
import { useIsMobile } from "~/hooks/use-mobile";
import { useFinlyActions, useFinlyInvoices, useFinlyOverlays } from "~/lib/finly-context";
import type { PaymentMethod, TransactionType } from "~/lib/finly-data";
import { loadMotionFeatures } from "~/lib/motion-features";

const CATEGORY_OPTIONS = [
	{ label: "Client Retainer", value: "Client Retainer" },
	{ label: "Client Milestone", value: "Client Milestone" },
	{ label: "Studio & Operations", value: "Studio & Operations" },
	{ label: "Software & Cloud", value: "Software & Cloud" },
	{ label: "Contractors & Legal", value: "Contractors & Legal" },
	{ label: "Travel & Client Meals", value: "Travel & Client Meals" },
];

const ACCOUNT_OPTIONS = [
	{ label: "Wise USD (···· 9104)", value: "Wise USD (···· 9104)" },
	{ label: "BCA Business Checking (···· 4821)", value: "BCA Business Checking (···· 4821)" },
];

export function QuickEntryDrawer() {
	const { quickEntryOpen, editingTransaction } = useFinlyOverlays();
	const invoices = useFinlyInvoices();
	const { closeQuickEntry, addTransaction, updateTransaction } = useFinlyActions();
	const isMobile = useIsMobile();

	const [txType, setTxType] = useState<TransactionType>("income");
	const [amountStr, setAmountStr] = useState("4800.00");
	const [title, setTitle] = useState("Meridian Labs — Sprint Milestone 2");
	const [category, setCategory] = useState("Client Retainer");
	const [date, setDate] = useState("Nov 24, 2026");
	const [method, setMethod] = useState<PaymentMethod>("Bank Transfer");
	const [account, setAccount] = useState("Wise USD (···· 9104)");
	const [invoiceId, setInvoiceId] = useState("#FNL-2026-081");
	const [note, setNote] = useState(
		"Quarterly design systems retainer — Milestone 1 settled via Wise international wire. Receipt archived for Q4 tax filing.",
	);
	const [receiptAttached, setReceiptAttached] = useState(false);

	const categoryOptions = useMemo(() => {
		if (!category || CATEGORY_OPTIONS.some((opt) => opt.value === category)) {
			return CATEGORY_OPTIONS;
		}
		return [{ label: category, value: category }, ...CATEGORY_OPTIONS];
	}, [category]);

	const invoiceOptions = useMemo(
		() => [
			{ label: "None (No invoice)", value: "none" },
			...invoices.map((inv) => ({ label: inv.number, value: inv.number })),
		],
		[invoices],
	);

	useEffect(() => {
		if (!quickEntryOpen) return;
		if (editingTransaction) {
			setTxType(editingTransaction.type);
			setAmountStr(editingTransaction.amount.toFixed(2));
			setTitle(editingTransaction.title);
			setCategory(editingTransaction.category);
			setDate(editingTransaction.date);
			setMethod(editingTransaction.method);
			setAccount(
				editingTransaction.account === "BCA Checking (···· 4821)"
					? "BCA Business Checking (···· 4821)"
					: editingTransaction.account,
			);
			setInvoiceId(editingTransaction.invoiceId || "none");
			setNote(editingTransaction.note ?? "");
			setReceiptAttached(Boolean(editingTransaction.receiptName));
		} else {
			setTxType("income");
			setAmountStr("4800.00");
			setTitle("Meridian Labs — Sprint Milestone 2");
			setCategory("Client Retainer");
			setDate("Nov 24, 2026");
			setMethod("Bank Transfer");
			setAccount("Wise USD (···· 9104)");
			setInvoiceId("#FNL-2026-081");
			setNote(
				"Quarterly design systems retainer — Milestone 1 settled via Wise international wire. Receipt archived for Q4 tax filing.",
			);
			setReceiptAttached(false);
		}
	}, [quickEntryOpen, editingTransaction]);

	const numericAmount = Number.parseFloat(amountStr.replace(/[^0-9.]/g, "")) || 0;

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (numericAmount <= 0) {
			toast.add({
				title: "Enter a valid amount",
				description: "Transaction amount must be greater than zero.",
				type: "error",
			});
			return;
		}
		const resolvedInvoiceId = invoiceId && invoiceId !== "none" ? invoiceId : undefined;
		if (editingTransaction) {
			updateTransaction(editingTransaction.id, {
				type: txType,
				amount: numericAmount,
				title,
				category,
				date,
				shortDate: date.replace(/,\s*\d{4}$/, ""),
				method,
				account,
				invoiceId: resolvedInvoiceId,
				note,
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
				invoiceId: resolvedInvoiceId,
				note,
			});
		}
		closeQuickEntry();
	};

	const formBody = (
		<form
			onSubmit={handleSubmit}
			className="finly-scrollbar mr-2 flex min-h-0 flex-1 flex-col justify-between gap-5 overflow-y-auto pr-2.5 pb-6 pl-6"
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
									active
										? "text-primary-foreground"
										: "text-muted-foreground hover:text-foreground",
								)}
							>
								{active && (
									<m.span
										layoutId="quick-entry-type-pill"
										className="absolute inset-0 rounded-full bg-primary shadow-[0_6px_16px_var(--shadow-card)]"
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

					<div className="grid grid-cols-2 gap-3">
						<Field>
							<FieldLabel>Category</FieldLabel>
							<Select
								items={categoryOptions}
								value={category}
								onValueChange={(val) => val && setCategory(val)}
							>
								<SelectTrigger className="h-12 w-full rounded-[var(--radius-input)] px-3.5 text-left font-normal">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{categoryOptions.map((opt) => (
											<SelectItem key={opt.value} value={opt.value}>
												{opt.label}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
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
							<FieldLabel>Linked Invoice</FieldLabel>
							<Select
								items={invoiceOptions}
								value={invoiceId || "none"}
								onValueChange={(val) => val && setInvoiceId(val)}
							>
								<SelectTrigger className="h-12 w-full rounded-[var(--radius-input)] px-3.5 text-left font-normal">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectGroup>
										{invoiceOptions.map((opt) => (
											<SelectItem key={opt.value} value={opt.value}>
												{opt.label}
											</SelectItem>
										))}
									</SelectGroup>
								</SelectContent>
							</Select>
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
					<Icon3D name="wave-receipt" size={48} />
					<div className="min-w-0 flex-1">
						<p className="text-xs font-semibold text-foreground">
							{receiptAttached
								? "retainer_q4_receipt.pdf · Verified PDF"
								: "Drop receipt PDF / JPG or tap to scan"}
						</p>
						<p className="text-[11px] text-muted-foreground">
							Auto-scans merchant, VAT &amp; date · Max 10MB
						</p>
					</div>
					<MaterialSymbol name="cloud_upload" size={18} className="text-muted-foreground" />
				</button>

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

	return (
		<LazyMotion features={loadMotionFeatures} strict>
			<MotionConfig reducedMotion="user">
				{isMobile ? (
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
				) : (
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
				)}
			</MotionConfig>
		</LazyMotion>
	);
}
