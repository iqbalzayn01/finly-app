import { cn } from "cn";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { FinlyLogoLockup, Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { toast } from "~/components/ui/toast";
import { calculateInvoiceTotals } from "~/lib/finance/optional-tax";
import { useFinlyActions, useFinlyInvoices, useFinlyWorkspace } from "~/lib/finly-context";
import { formatMoney, type InvoiceLineItem } from "~/lib/finly-data";

export function meta() {
	return [{ title: "Finly — Invoice Builder & Live Preview" }];
}

export default function InvoiceBuilderPage() {
	const invoices = useFinlyInvoices();
	const { activeWorkspace } = useFinlyWorkspace();
	const { saveInvoice } = useFinlyActions();
	const [searchParams] = useSearchParams();
	const targetId = searchParams.get("id");
	const initial = useMemo(
		() => invoices.find((i) => i.id === targetId) ?? invoices[0],
		[invoices, targetId],
	);

	const [number, setNumber] = useState(initial.number);
	const [clientCombined, setClientCombined] = useState(
		`${initial.clientName} (${initial.clientEmail})`,
	);
	const [issuedDate, setIssuedDate] = useState(initial.issuedDate);
	const [dueDate, setDueDate] = useState(initial.dueDate);
	const [lineItems, setLineItems] = useState<InvoiceLineItem[]>(initial.lineItems);
	const [paymentNotes, setPaymentNotes] = useState(initial.paymentNotes);
	const [taxRateInput, setTaxRateInput] = useState(
		initial.taxRate > 0 ? String(initial.taxRate) : "",
	);
	const [taxEditorOpen, setTaxEditorOpen] = useState(initial.taxRate > 0);
	const [discountEnabled, setDiscountEnabled] = useState(initial.discountEnabled);
	const [autoRemind, setAutoRemind] = useState(initial.autoRemind);
	const [mobilePane, setMobilePane] = useState<"edit" | "preview">("edit");

	useEffect(() => {
		setNumber(initial.number);
		setClientCombined(`${initial.clientName} (${initial.clientEmail})`);
		setIssuedDate(initial.issuedDate);
		setDueDate(initial.dueDate);
		setLineItems(initial.lineItems);
		setPaymentNotes(initial.paymentNotes);
		setTaxRateInput(initial.taxRate > 0 ? String(initial.taxRate) : "");
		setTaxEditorOpen(initial.taxRate > 0);
		setDiscountEnabled(initial.discountEnabled);
		setAutoRemind(initial.autoRemind);
	}, [initial]);

	const parsedClient = useMemo(() => {
		const parts = clientCombined.split("(");
		const name = (parts[0] || initial.clientName).trim();
		const email = parts[1] ? parts[1].replace(")", "").trim() : initial.clientEmail;
		return { name, email };
	}, [clientCombined, initial.clientName, initial.clientEmail]);

	const totals = useMemo(
		() =>
			calculateInvoiceTotals(lineItems, {
				taxRate: taxRateInput,
				discountRate: discountEnabled ? 0.05 : 0,
			}),
		[lineItems, taxRateInput, discountEnabled],
	);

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
			clientName: parsedClient.name,
			clientEmail: parsedClient.email,
			issuedDate: issuedDate.trim() || initial.issuedDate,
			dueDate: dueDate.trim() || initial.dueDate,
			timelineLabel:
				status === "draft"
					? "Draft · Saved just now"
					: `Due ${dueDate.trim() || initial.dueDate} · ${parsedClient.email}`,
			status,
			taxRate: totals.taxRate,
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
			<header className="flex flex-wrap items-center justify-between gap-4">
				<h1 className="type-h1 text-foreground">
					<span className="hidden lg:inline">New Invoice · {number}</span>
					<span className="lg:hidden">Invoice {number}</span>
				</h1>

				<div className="flex flex-wrap items-center gap-2.5">
					<Button
						variant="outline"
						className="hidden lg:inline-flex"
						onClick={() => handleSave("draft")}
					>
						Save Draft
					</Button>
					<Button
						variant="outline"
						className="hidden lg:inline-flex"
						onClick={() =>
							toast.add({
								title: "Invoice PDF exported",
								description: `${number}.pdf ready for download.`,
								type: "success",
							})
						}
					>
						<MaterialSymbol name="download" size={18} data-icon="inline-start" />
						Export PDF
					</Button>
					<Button onClick={() => handleSave("pending")}>Send &amp; Copy Link</Button>
				</div>
			</header>

			<div className="flex justify-center lg:hidden">
				<div className="glass-subtle inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] p-1">
					{(["edit", "preview"] as const).map((tab) => (
						<button
							key={tab}
							type="button"
							onClick={() => setMobilePane(tab)}
							className={cn(
								"rounded-full px-5 py-1.5 text-xs font-semibold transition-colors",
								mobilePane === tab
									? "bg-primary text-primary-foreground shadow-[0_6px_16px_var(--shadow-card)]"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							{tab === "edit" ? "Edit Form" : "Live Preview"}
						</button>
					))}
				</div>
			</div>

			<div className="grid grid-cols-1 gap-[var(--gutter-bento)] lg:grid-cols-2">
				<section
					className={cn(
						"glass-surface glass-rim flex flex-col justify-between gap-5 rounded-[var(--radius-bento)] p-[var(--padding-bento)]",
						mobilePane !== "edit" && "hidden lg:flex",
					)}
				>
					<div className="flex flex-col gap-4">
						<div className="glass-subtle flex items-center justify-between gap-3 rounded-[var(--radius-well)] border border-[var(--border-subtle)] p-4">
							<div className="flex items-center gap-3">
								<Icon3D name="digital-contract" size={44} />
								<div>
									<p className="text-sm font-semibold text-foreground">Invoice Details</p>
									<p className="text-xs text-muted-foreground">
										Adds paid amount to Income automatically
									</p>
								</div>
							</div>
							<Button variant="outline" size="xs" onClick={addLineItem}>
								<MaterialSymbol name="add" weight={500} size={14} data-icon="inline-start" />
								Line Item
							</Button>
						</div>

						<FieldGroup className="gap-3.5">
							<Field>
								<FieldLabel htmlFor="ib-client">Client</FieldLabel>
								<Input
									id="ib-client"
									value={clientCombined}
									onChange={(e) => setClientCombined(e.target.value)}
								/>
							</Field>

							<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
								<Field>
									<FieldLabel htmlFor="ib-issued">Issue Date</FieldLabel>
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

							<div className="flex flex-col gap-3">
								{lineItems.map((li, idx) => (
									<div key={li.id} className="grid grid-cols-12 items-end gap-2.5">
										<Field className="col-span-12 sm:col-span-6">
											<FieldLabel>Line Item {idx + 1}</FieldLabel>
											<Input
												aria-label={`Line item ${idx + 1} description`}
												value={li.description}
												onChange={(e) => updateLineItem(li.id, { description: e.target.value })}
											/>
										</Field>
										<Field className="col-span-4 sm:col-span-2">
											<FieldLabel>Qty</FieldLabel>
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
												className="pl-2.5 pr-7 text-center tabular-nums"
											/>
										</Field>
										<Field className="col-span-6 sm:col-span-3">
											<FieldLabel>Unit Price</FieldLabel>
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
												className="pl-3 pr-8 text-right tabular-nums"
											/>
										</Field>
										<div className="col-span-2 flex justify-end pb-2 sm:col-span-1">
											<Button
												type="button"
												variant="secondary"
												size="icon-xs"
												aria-label="Remove line item"
												onClick={() => removeLineItem(li.id)}
												disabled={lineItems.length <= 1}
												className="glass-subtle size-8 rounded-full border border-[var(--border-input-default)] text-muted-foreground hover:border-[var(--border-input-hover)] hover:bg-glass-elevated hover:text-foreground"
											>
												<MaterialSymbol name="close" size={14} />
											</Button>
										</div>
									</div>
								))}
							</div>

							<Field>
								<FieldLabel htmlFor="ib-notes">Payment Notes</FieldLabel>
								<Input
									id="ib-notes"
									value={paymentNotes}
									onChange={(e) => setPaymentNotes(e.target.value)}
								/>
							</Field>
						</FieldGroup>
					</div>

					<div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-4">
						<div className="flex flex-wrap items-center gap-2">
							<button
								type="button"
								onClick={() => {
									if (taxEditorOpen && !totals.hasTax) {
										setTaxEditorOpen(false);
									} else {
										setTaxEditorOpen(true);
									}
								}}
								className={cn(
									"rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
									totals.hasTax || taxEditorOpen
										? "border-primary bg-brand-tint text-brand-link"
										: "glass-subtle border-[var(--border-subtle)] text-muted-foreground hover:text-foreground",
								)}
							>
								{totals.hasTax ? `Tax (${totals.taxRate}%)` : "Optional Tax (%)"}
							</button>
							{taxEditorOpen && (
								<div className="glass-subtle inline-flex h-[34px] items-center gap-1 rounded-full border border-primary/50 px-3">
									<input
										type="text"
										inputMode="decimal"
										aria-label="Optional tax percentage"
										value={taxRateInput}
										onChange={(e) => setTaxRateInput(e.target.value)}
										placeholder="0"
										className="w-10 bg-transparent text-right text-xs font-semibold text-foreground tabular-nums outline-none placeholder:text-[var(--text-muted)]"
									/>
									<span className="text-xs font-semibold text-muted-foreground">%</span>
								</div>
							)}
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
									Total Invoice Due ({lineItems.length} {lineItems.length === 1 ? "item" : "items"})
								</p>
								<p className="mt-0.5 type-kpi-hero text-foreground">
									{formatMoney(totals.total, activeWorkspace.currency)}
								</p>
							</div>
						</div>
					</div>
				</section>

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

						<div className="mx-auto w-full max-w-[480px] rounded-[24px] border border-[var(--a4-paper-border)] bg-[var(--a4-paper-bg)] p-6 text-[var(--a4-paper-text)] shadow-sm">
							<div className="flex items-start justify-between gap-4 border-b border-[var(--a4-paper-hairline)] pb-5">
								<FinlyLogoLockup size={36} />
								<div className="text-right">
									<p className="text-[11px] font-semibold tracking-wider text-[var(--a4-paper-muted)] uppercase">
										INVOICE
									</p>
									<p className="font-heading text-base font-semibold tabular-nums">{number}</p>
								</div>
							</div>

							<div className="mt-5 flex flex-wrap items-start justify-between gap-4">
								<div>
									<p className="text-[11px] font-semibold tracking-wider text-[var(--a4-paper-muted)] uppercase">
										BILL TO
									</p>
									<p className="mt-1 text-sm font-semibold">{parsedClient.name}</p>
									<p className="text-xs text-[var(--a4-paper-muted)]">{parsedClient.email}</p>
								</div>
								<div className="text-right text-xs text-[var(--a4-paper-muted)]">
									<p>Issued: {issuedDate}</p>
									<p className="mt-0.5 font-semibold text-[var(--a4-paper-text)]">Due: {dueDate}</p>
								</div>
							</div>

							<div className="mt-6 flex flex-col divide-y divide-[var(--a4-paper-hairline)] border-y border-[var(--a4-paper-hairline)]">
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
									{totals.hasTax
										? `Tax (${totals.taxRate}%) ${formatMoney(totals.taxAmount, activeWorkspace.currency)}`
										: `Tax (optional) ${formatMoney(0, activeWorkspace.currency)}`}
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
								<span className="font-semibold">finly.app/pay/{number.replace("#", "")}</span>
							</div>
						</div>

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
								<MaterialSymbol name="content_copy" size={16} data-icon="inline-start" />
								Copy URL
							</Button>
						</div>
					</div>
				</section>
			</div>
		</div>
	);
}
