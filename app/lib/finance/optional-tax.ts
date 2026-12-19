import type { InvoiceLineItem } from "~/lib/finly-data";

export interface InvoiceTotals {
	subtotal: number;
	discount: number;
	taxable: number;
	taxRate: number;
	taxAmount: number;
	hasTax: boolean;
	total: number;
}

function roundCurrency(value: number): number {
	return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function parseOptionalTaxRate(raw: string | number | null | undefined): number {
	if (raw === null || raw === undefined) return 0;
	if (typeof raw === "number") {
		if (!Number.isFinite(raw) || raw <= 0) return 0;
		return Math.min(100, roundCurrency(raw));
	}
	const cleaned = raw.trim().replace(/%/g, "");
	if (!cleaned) return 0;
	const parsed = Number.parseFloat(cleaned);
	if (!Number.isFinite(parsed) || parsed <= 0) return 0;
	return Math.min(100, roundCurrency(parsed));
}

export function calculateInvoiceTotals(
	lineItems: readonly Pick<InvoiceLineItem, "qty" | "rate">[],
	options: { taxRate?: string | number | null; discountRate?: number } = {},
): InvoiceTotals {
	const subtotal = roundCurrency(
		lineItems.reduce((sum, item) => sum + Math.max(0, item.qty) * Math.max(0, item.rate), 0),
	);
	const discountRate =
		typeof options.discountRate === "number" && options.discountRate > 0 ? options.discountRate : 0;
	const discount = roundCurrency(subtotal * discountRate);
	const taxable = roundCurrency(Math.max(0, subtotal - discount));
	const taxRate = parseOptionalTaxRate(options.taxRate);
	const hasTax = taxRate > 0;
	const taxAmount = hasTax ? roundCurrency(taxable * (taxRate / 100)) : 0;
	const total = roundCurrency(taxable + taxAmount);

	return {
		subtotal,
		discount,
		taxable,
		taxRate,
		taxAmount,
		hasTax,
		total,
	};
}
