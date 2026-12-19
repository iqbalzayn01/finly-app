import { describe, expect, it } from "vitest";
import { calculateInvoiceTotals, parseOptionalTaxRate } from "~/lib/finance/optional-tax";

describe("Optional manual invoice tax calculation", () => {
	const sampleItems = [
		{ qty: 1, rate: 2400 },
		{ qty: 1, rate: 800 },
	];

	it("defaults blank, null, zero, or negative inputs to 0% with tax cleanly omitted", () => {
		expect(parseOptionalTaxRate("")).toBe(0);
		expect(parseOptionalTaxRate("   ")).toBe(0);
		expect(parseOptionalTaxRate(null)).toBe(0);
		expect(parseOptionalTaxRate(undefined)).toBe(0);
		expect(parseOptionalTaxRate(0)).toBe(0);
		expect(parseOptionalTaxRate("-5")).toBe(0);

		const totals = calculateInvoiceTotals(sampleItems, { taxRate: "" });
		expect(totals).toEqual({
			subtotal: 3200,
			discount: 0,
			taxable: 3200,
			taxRate: 0,
			taxAmount: 0,
			hasTax: false,
			total: 3200,
		});
	});

	it("computes rounded subtotal, optional manual tax, and grand total for custom rates", () => {
		const totals = calculateInvoiceTotals(sampleItems, { taxRate: "10%" });
		expect(totals.hasTax).toBe(true);
		expect(totals.taxRate).toBe(10);
		expect(totals.taxAmount).toBe(320);
		expect(totals.total).toBe(3520);

		const fractional = calculateInvoiceTotals([{ qty: 3, rate: 33.33 }], { taxRate: "8.25" });
		expect(fractional.subtotal).toBe(99.99);
		expect(fractional.taxAmount).toBe(8.25);
		expect(fractional.total).toBe(108.24);
	});

	it("applies optional discount before optional manual tax and clamps tax rate at 100%", () => {
		const discounted = calculateInvoiceTotals(sampleItems, {
			taxRate: "5",
			discountRate: 0.05,
		});
		expect(discounted.subtotal).toBe(3200);
		expect(discounted.discount).toBe(160);
		expect(discounted.taxable).toBe(3040);
		expect(discounted.taxAmount).toBe(152);
		expect(discounted.total).toBe(3192);

		expect(parseOptionalTaxRate(150)).toBe(100);
	});
});
