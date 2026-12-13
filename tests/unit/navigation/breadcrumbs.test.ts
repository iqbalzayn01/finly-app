import { describe, expect, it } from "vitest";
import { type BreadcrumbSegment, getBreadcrumbs } from "~/lib/breadcrumbs";

function simplify(segments: readonly BreadcrumbSegment[]) {
	return segments.map((seg) =>
		seg.kind === "invoice"
			? {
					id: seg.id,
					kind: seg.kind,
					fallbackLabel: seg.fallbackLabel,
					invoiceId: seg.invoiceId,
				}
			: {
					id: seg.id,
					kind: seg.kind,
					label: seg.label,
					to: seg.to,
				},
	);
}

describe("getBreadcrumbs declarative registry", () => {
	it("resolves every workspace route hierarchy accurately", () => {
		expect(simplify(getBreadcrumbs("/"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "overview", kind: "static", label: "Overview", to: "/" },
		]);

		expect(simplify(getBreadcrumbs("/empty"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "empty", kind: "static", label: "Overview", to: "/" },
		]);

		expect(simplify(getBreadcrumbs("/transactions"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "transactions", kind: "static", label: "Transactions", to: "/transactions" },
		]);

		expect(simplify(getBreadcrumbs("/invoices"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
		]);

		expect(simplify(getBreadcrumbs("/clients"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{ id: "clients", kind: "static", label: "Clients", to: "/clients" },
		]);

		expect(simplify(getBreadcrumbs("/analytics"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "analytics", kind: "static", label: "Reports", to: "/analytics" },
		]);

		expect(simplify(getBreadcrumbs("/settings"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "settings", kind: "static", label: "Settings", to: "/settings" },
		]);

		expect(simplify(getBreadcrumbs("/sync"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "settings", kind: "static", label: "Settings", to: "/settings" },
			{ id: "sync", kind: "static", label: "Sync Status", to: "/sync" },
		]);
	});

	it("normalizes slashes and enforces segment-boundary matching", () => {
		expect(simplify(getBreadcrumbs("/transactions/"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "transactions", kind: "static", label: "Transactions", to: "/transactions" },
		]);

		expect(simplify(getBreadcrumbs(" //sync/// "))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "settings", kind: "static", label: "Settings", to: "/settings" },
			{ id: "sync", kind: "static", label: "Sync Status", to: "/sync" },
		]);

		expect(simplify(getBreadcrumbs("/invoices/builder/"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{
				id: "invoice-builder",
				kind: "invoice",
				fallbackLabel: "#FNL-2026-084",
				invoiceId: null,
			},
		]);

		expect(simplify(getBreadcrumbs("/settings/billing"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "settings", kind: "static", label: "Settings", to: "/settings" },
		]);

		expect(simplify(getBreadcrumbs("/invoices/builder/draft"))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{
				id: "invoice-builder",
				kind: "invoice",
				fallbackLabel: "#FNL-2026-084",
				invoiceId: null,
			},
		]);

		// Sibling-prefix strings must NOT match parent routes
		for (const unknownPath of [
			"/transactions-archive",
			"/invoices-v2",
			"/settings-old",
			"/unknown-route",
			"",
		]) {
			expect(simplify(getBreadcrumbs(unknownPath))).toEqual([
				{ id: "root", kind: "static", label: "Finly", to: "/" },
				{ id: "overview", kind: "static", label: "Overview", to: "/" },
			]);
		}
	});

	it("attaches dynamic invoice ids only on the invoice builder route", () => {
		expect(simplify(getBreadcrumbs("/invoices/builder", { targetInvoiceId: "inv-2" }))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{
				id: "invoice-builder",
				kind: "invoice",
				fallbackLabel: "#FNL-2026-084",
				invoiceId: "inv-2",
			},
		]);

		expect(simplify(getBreadcrumbs("/transactions", { targetInvoiceId: "inv-2" }))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "transactions", kind: "static", label: "Transactions", to: "/transactions" },
		]);
	});

	it("appends active overlay segments on both static and dynamic trails", () => {
		expect(simplify(getBreadcrumbs("/clients", { overlay: "quick-entry" }))).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{ id: "clients", kind: "static", label: "Clients", to: "/clients" },
			{ id: "overlay:quick-entry", kind: "static", label: "New Entry", to: undefined },
		]);

		expect(
			simplify(
				getBreadcrumbs("/invoices/builder", {
					targetInvoiceId: "inv-3",
					overlay: "upgrade-plan",
				}),
			),
		).toEqual([
			{ id: "root", kind: "static", label: "Finly", to: "/" },
			{ id: "invoices", kind: "static", label: "Invoices", to: "/invoices" },
			{
				id: "invoice-builder",
				kind: "invoice",
				fallbackLabel: "#FNL-2026-084",
				invoiceId: "inv-3",
			},
			{ id: "overlay:upgrade-plan", kind: "static", label: "Upgrade Plan", to: undefined },
		]);
	});

	it("reuses frozen precomputed static trails when no overlay is active", () => {
		const first = getBreadcrumbs("/sync");
		const second = getBreadcrumbs("/sync/");
		expect(first).toBe(second);
		expect(Object.isFrozen(first)).toBe(true);
	});
});
