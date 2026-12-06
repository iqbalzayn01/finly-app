import { cn } from "cn";
import { CopyIcon, DownloadIcon, PlusIcon, Trash2Icon } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { FinlyLogoLockup, Icon3D, StatusPill } from "~/components/finly/brand";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { toast } from "~/components/ui/toast";
import { useFinly } from "~/lib/finly-context";
import { formatMoney, type InvoiceLineItem } from "~/lib/finly-data";
import { InvoicesSubNav } from "~/routes/invoices";

export function meta() {
	return [{ title: "Finly — Invoice Builder & Live Preview" }];
}

export default function InvoiceBuilderPage() {
	const { invoices, activeWorkspace, saveInvoice } = useFinly();
	const [searchParams] = useSearchParams();
	const targetId = searchParams.get("id");
	const initial = invoices.find((i) => i.id === targetId) ?? invoices[0];

	const [number, setNumber] = useState(initial.number);
	const [clientName, setClientName] = useState(initial.clientName);
	const [clientEmail, setClientEmail] = useState(initial.clientEmail);
	const [issuedDate, setIssuedDate] = useState(initial.issuedDate);
	const [dueDate, setDueDate] = useState(initial.dueDate);
	const [lineItems, setLineItems] = useState<InvoiceLineItem[]>(initial.lineItems);
	const [paymentNotes, setPaymentNotes] = useState(initial.paymentNotes);
	const [vatEnabled, setVatEnabled] = useState(initial.vatEnabled);
	const [discountEnabled, setDiscountEnabled] = useState(initial.discountEnabled);
	const [autoRemind, setAutoRemind] = useState(initial.autoRemind);
	const [mobilePane, setMobilePane] = useState<"edit" | "preview">("edit");

	const totals = useMemo(() => {
		const subtotal = lineItems.reduce((sum, item) => sum + item.qty * item.rate, 0);
		const discount = discountEnabled ? subtotal * 0.05 : 0;
		const taxable = subtotal - discount;
		const vat = vatEnabled ? taxable * 0.11 : 0;
		return { subtotal, discount, vat, total: taxable + vat };
	}, [lineItems, vatEnabled, discountEnabled]);

	const addLineItem = () => {
		setLineItems((prev) => [
			...prev,
			{ id: `li-${Date.now()}`, description: "Advisory & Design QA", qty: 1, rate: 600 },
		]);
	};

	const updateLineItem = (id: string, patch: Partial<InvoiceLineItem>) => {
		setLineItems((prev) => prev.map((li) => (li.id === id ? { ...li, ...patch } : li)));
	};

	const removeLineItem = (id: string) => {
		if (lineItems.length <= 1) return;
		setLineItems((prev) => prev.filter((li) => li.id !== id));
	};

	const handleSave = (status: "draft" | "pending") => {
		saveInvoice({
			id: initial.id,
			number,
			clientName,
			clientEmail,
			issuedDate,
			dueDate,
			timelineLabel:
				status === "draft" ? "Draft · Saved just now" : `Due ${dueDate} · ${clientEmail}`,
			status,
			vatEnabled,
			discountEnabled,
			autoRemind,
			paymentNotes,
			terms: "Net 14 Terms",
			lineItems,
		});
	};

	const copyPayUrl = async () => {
		const url = `https://finly.app/pay/${number.replace("#", "")}`;
		try {
			await navigator.clipboard.writeText(url);
		} catch {
			// clipboard optional in headless env
		}
		toast.add({
			title: "Payment link copied",
			description: url,
			type: "success",
		});
	};

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Toolbar */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div className="flex flex-col gap-2.5">
					<h1 className="type-h1 text-foreground">Invoice Builder · {number}</h1>
					<InvoicesSubNav active="builder" />
				</div>

				<div className="flex flex-wrap items-center gap-2.5">
					<Button variant="outline" onClick={() => handleSave("draft")}>
						Save Draft
					</Button>
					<Button
						variant="outline"
						onClick={() =>
							toast.add({
								title: "Invoice PDF exported",
								description: `${number}.pdf ready for download.`,
								type: "success",
							})
						}
					>
						<DownloadIcon data-icon="inline-start" />
						Export PDF
					</Button>
					<Button onClick={() => handleSave("pending")}>Send &amp; Copy Link</Button>
				</div>
			</header>

			{/* Mobile Segmented Switcher */}
			<div className="flex justify-center lg:hidden">
				<div className="glass-subtle inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
					{(["edit", "preview"] as const).map((tab) => (
						<button
							key={tab}
							type="button"
							onClick={() => setMobilePane(tab)}
							className={cn(
								"rounded-full px-5 py-1.5 text-xs font-semibold transition-colors",
								mobilePane === tab ? "glass-elevated text-foreground" : "text-muted-foreground",
							)}
						>
							{tab === "edit" ? "Edit Form" : "Live Preview"}
						</button>
					))}
				</div>
			</div>

			{/* 50:50 Split-Screen Editor & Live Invoice Preview */}
			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] lg:grid-cols-2">
				{/* Left Editor Pane */}
				<section
					className={cn(
						"glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
						mobilePane !== "edit" && "hidden lg:flex",
					)}
				>
					<div className="flex flex-col gap-4">
						{/* 3D Contract Header */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<div className="flex items-center gap-3">
								<Icon3D name="digital-contract" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">Edit Invoice</p>
									<p className="text-xs text-muted-foreground">
										Adds paid amount to Income automatically
									</p>
								</div>
							</div>
							<Button variant="outline" size="xs" onClick={addLineItem}>
								<PlusIcon data-icon="inline-start" />
								Line Item
							</Button>
						</div>

						<FieldGroup className="gap-3.5">
							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
								<Field>
									<FieldLabel htmlFor="ib-client">Client</FieldLabel>
									<Input
										id="ib-client"
										value={clientName}
										onChange={(e) => setClientName(e.target.value)}
									/>
								</Field>
								<Field>
									<FieldLabel htmlFor="ib-email">Client Email</FieldLabel>
									<Input
										id="ib-email"
										value={clientEmail}
										onChange={(e) => setClientEmail(e.target.value)}
									/>
								</Field>
							</div>

							<div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
								<Field>
									<FieldLabel htmlFor="ib-num">Invoice #</FieldLabel>
									<Input id="ib-num" value={number} onChange={(e) => setNumber(e.target.value)} />
								</Field>
								<Field>
									<FieldLabel htmlFor="ib-issued">Issued</FieldLabel>
									<Input
										id="ib-issued"
										value={issuedDate}
										onChange={(e) => setIssuedDate(e.target.value)}
									/>
								</Field>
								<Field>
									<FieldLabel htmlFor="ib-due">Due Date</FieldLabel>
									<Input id="ib-due" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
								</Field>
							</div>

							{/* Dynamic Line Items */}
							<div className="flex flex-col gap-2.5">
								<span className="text-xs font-medium text-muted-foreground">Line Items</span>
								{lineItems.map((li, idx) => (
									<div
										key={li.id}
										className="glass-subtle grid grid-cols-12 items-center gap-2 rounded-[16px] border border-[var(--border-subtle)] p-2.5"
									>
										<Input
											aria-label={`Line item ${idx + 1} description`}
											value={li.description}
											onChange={(e) => updateLineItem(li.id, { description: e.target.value })}
											className="col-span-6 h-9 border-0 bg-transparent px-2 text-xs"
										/>
										<Input
											type="number"
											min={1}
											aria-label={`Line item ${idx + 1} qty`}
											value={li.qty}
											onChange={(e) =>
												updateLineItem(li.id, {
													qty: Math.max(1, Number(e.target.value) || 1),
												})
											}
											className="col-span-2 h-9 border-0 bg-transparent px-2 text-center text-xs tabular-nums"
										/>
										<Input
											type="number"
											min={0}
											aria-label={`Line item ${idx + 1} rate`}
											value={li.rate}
											onChange={(e) =>
												updateLineItem(li.id, {
													rate: Math.max(0, Number(e.target.value) || 0),
												})
											}
											className="col-span-3 h-9 border-0 bg-transparent px-2 text-right text-xs tabular-nums"
										/>
										<Button
											type="button"
											variant="ghost"
											size="icon-xs"
											aria-label="Remove line item"
											onClick={() => removeLineItem(li.id)}
											disabled={lineItems.length <= 1}
											className="col-span-1 justify-self-end"
										>
											<Trash2Icon />
										</Button>
									</div>
								))}
							</div>

							<Field>
								<FieldLabel htmlFor="ib-notes">Payment Notes</FieldLabel>
								<Textarea
									id="ib-notes"
									value={paymentNotes}
									onChange={(e) => setPaymentNotes(e.target.value)}
									className="min-h-16"
								/>
							</Field>
						</FieldGroup>
					</div>

					{/* Tax Toggles & Total Well */}
					<div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-4">
						<div className="flex flex-wrap gap-2">
							<button
								type="button"
								onClick={() => setVatEnabled(false)}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
									!vatEnabled
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								{!vatEnabled ? "✓ " : ""}0% Export VAT
							</button>
							<button
								type="button"
								onClick={() => setVatEnabled(true)}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
									vatEnabled
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								{vatEnabled ? "✓ " : ""}11% VAT
							</button>
							<button
								type="button"
								onClick={() => setDiscountEnabled((d) => !d)}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
									discountEnabled
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								{discountEnabled ? "✓ 5% Discount" : "+ Discount"}
							</button>
							<button
								type="button"
								onClick={() => setAutoRemind((r) => !r)}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
									autoRemind
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground",
								)}
							>
								Auto-Remind 3d
							</button>
						</div>

						<div className="glass-subtle flex items-center justify-between rounded-[var(--radius-well)] border border-[var(--border-subtle)] px-5 py-4">
							<div>
								<p className="text-xs text-muted-foreground">
									Total Invoice Due ({lineItems.length} items · Net 14)
								</p>
								<p className="mt-0.5 type-kpi-hero text-foreground">
									{formatMoney(totals.total, activeWorkspace.currency)}
								</p>
							</div>
						</div>
					</div>
				</section>

				{/* Right Live Preview Stage */}
				<section
					className={cn("flex flex-col gap-4", mobilePane !== "preview" && "hidden lg:flex")}
				>
					<div className="glass-surface glass-rim flex flex-1 flex-col justify-between gap-6 rounded-[var(--radius-bento)] p-[var(--padding-bento)]">
						<div className="flex items-center justify-between gap-2">
							<span className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
								LIVE INVOICE PREVIEW
							</span>
							<StatusPill tone="positive" dot>
								Client Portal Live
							</StatusPill>
						</div>

						{/* Crisp Invoice Paper Sheet */}
						<div className="rounded-[24px] border border-[var(--border-subtle)] bg-[#FCFDFC] p-6 text-[#18201D] shadow-sm dark:bg-[#141917] dark:text-[#EFF3F1]">
							<div className="flex items-start justify-between gap-4 border-b border-current/10 pb-5">
								<FinlyLogoLockup size={36} />
								<div className="text-right">
									<p className="text-[11px] font-semibold tracking-wider opacity-60 uppercase">
										INVOICE
									</p>
									<p className="font-heading text-base font-semibold tabular-nums">{number}</p>
								</div>
							</div>

							<div className="mt-5 flex flex-wrap items-start justify-between gap-4">
								<div>
									<p className="text-[11px] font-semibold tracking-wider opacity-60 uppercase">
										BILL TO
									</p>
									<p className="mt-1 text-sm font-semibold">{clientName}</p>
									<p className="text-xs opacity-70">{clientEmail}</p>
								</div>
								<div className="text-right text-xs opacity-75">
									<p>Issued: {issuedDate}</p>
									<p className="mt-0.5 font-semibold opacity-100">Due: {dueDate}</p>
								</div>
							</div>

							<div className="mt-6 flex flex-col divide-y divide-current/10 border-y border-current/10">
								{lineItems.map((li) => (
									<div key={li.id} className="flex items-center justify-between py-3 text-xs">
										<span className="font-medium">
											{li.description} ({li.qty}x)
										</span>
										<span className="font-semibold tabular-nums">
											{formatMoney(li.qty * li.rate, activeWorkspace.currency)}
										</span>
									</div>
								))}
							</div>

							<div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs opacity-75">
								<span>
									Subtotal {formatMoney(totals.subtotal, activeWorkspace.currency)} ·{" "}
									{vatEnabled
										? `VAT (11%) ${formatMoney(totals.vat, activeWorkspace.currency)}`
										: `Export VAT (0%) ${formatMoney(0, activeWorkspace.currency)}`}
								</span>
								<span>Net 14 Terms</span>
							</div>

							<div className="mt-5 flex items-center justify-between rounded-[16px] bg-current/5 px-4 py-3.5">
								<span className="text-xs font-medium opacity-80">
									Total Amount Due ({activeWorkspace.currency})
								</span>
								<span className="font-heading text-2xl font-semibold tabular-nums">
									{formatMoney(totals.total, activeWorkspace.currency)}
								</span>
							</div>

							<div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[11px] opacity-65">
								<span>{paymentNotes}</span>
								<span className="font-semibold">
									finly.app/pay/{number.replace("#FNL-2026-", "")}
								</span>
							</div>
						</div>

						{/* 3D Export & Copy URL Card */}
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[20px] border border-[var(--border-subtle)] p-4">
							<div className="flex min-w-0 items-center gap-3">
								<Icon3D name="export-pdf-badge" size={44} />
								<div className="min-w-0">
									<p className="truncate text-xs font-semibold text-foreground">
										finly.app/pay/{number.replace("#", "")}
									</p>
									<p className="text-[11px] text-muted-foreground">
										PDF invoice + online payment link
									</p>
								</div>
							</div>
							<Button variant="outline" size="sm" onClick={copyPayUrl}>
								<CopyIcon data-icon="inline-start" />
								Copy URL
							</Button>
						</div>
					</div>
				</section>
			</div>
		</div>
	);
}
