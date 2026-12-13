import { describe, expect, it } from "vitest";
import { INITIAL_TRANSACTIONS, type TransactionItem } from "~/lib/finly-data";
import {
	appendCursorBatch,
	DEFAULT_LEDGER_BATCH_SIZE,
	exportTransactionsToCsv,
	formatCsvCell,
	queryLedgerCursorPage,
	reconcileLedgerWindow,
} from "~/lib/workflows/ledger-pagination";

function makeTx(
	id: string,
	createdAt: string,
	overrides: Partial<TransactionItem> = {},
): TransactionItem {
	return {
		id,
		createdAt,
		title: `Entry ${id}`,
		category: "Client Retainer",
		date: "Nov 20, 2026",
		shortDate: "Nov 20",
		timestamp: "Bank Transfer · Nov 20, 2026 · 09:00 WIB",
		type: "income",
		method: "Bank Transfer",
		amount: 1000,
		account: "Wise USD (···· 9104)",
		...overrides,
	};
}

describe("Ledger filtering, search & composite cursor pagination", () => {
	it("returns first batch with limit+1 hasMore detection and CursorPage contract", () => {
		const page1 = queryLedgerCursorPage(INITIAL_TRANSACTIONS, { limit: DEFAULT_LEDGER_BATCH_SIZE });
		expect(page1.items).toHaveLength(10);
		expect(page1.hasMore).toBe(true);
		expect(page1.nextCursor).toEqual({
			createdAt: page1.items[9].createdAt,
			id: page1.items[9].id,
		});

		const page2 = queryLedgerCursorPage(INITIAL_TRANSACTIONS, {
			cursor: page1.nextCursor,
			limit: DEFAULT_LEDGER_BATCH_SIZE,
		});
		expect(page2.items).toHaveLength(2);
		expect(page2.hasMore).toBe(false);
		expect(page2.nextCursor).toBeNull();

		const combined = appendCursorBatch(page1.items, page2.items);
		expect(combined.map((tx) => tx.id)).toEqual(INITIAL_TRANSACTIONS.map((tx) => tx.id));
	});

	it("orders descending by composite (createdAt, id) and breaks same-millisecond ties without skips", () => {
		const sameMs = "2026-11-25T10:00:00.000Z";
		const dataset = [
			makeTx("tx-b", sameMs),
			makeTx("tx-a", sameMs),
			makeTx("tx-c", sameMs),
			makeTx("tx-d", "2026-11-25T11:00:00.000Z"),
			makeTx("tx-0", "2026-11-24T09:00:00.000Z"),
		];

		const p1 = queryLedgerCursorPage(dataset, { limit: 2 });
		expect(p1.items.map((x) => x.id)).toEqual(["tx-d", "tx-c"]);
		expect(p1.hasMore).toBe(true);

		const p2 = queryLedgerCursorPage(dataset, { cursor: p1.nextCursor, limit: 2 });
		expect(p2.items.map((x) => x.id)).toEqual(["tx-b", "tx-a"]);
		expect(p2.hasMore).toBe(true);

		const p3 = queryLedgerCursorPage(dataset, { cursor: p2.nextCursor, limit: 2 });
		expect(p3.items.map((x) => x.id)).toEqual(["tx-0"]);
		expect(p3.hasMore).toBe(false);
		expect(p3.nextCursor).toBeNull();
	});

	it("handles case-insensitive search, type chips, payment method, and fiscal period scoping", () => {
		const extendedDataset = [
			...INITIAL_TRANSACTIONS,
			makeTx("tx-oct-1", "2026-10-15T10:00:00.000Z", {
				date: "Oct 15, 2026",
				title: "October Archive Entry",
				method: "E-Wallet",
			}),
		];

		const searchPage = queryLedgerCursorPage(extendedDataset, {
			query: "lumen",
			period: "ytd-2026",
		});
		expect(searchPage.items).toHaveLength(1);
		expect(searchPage.items[0].invoiceId).toBe("#FNL-2026-082");

		const incomeBank = queryLedgerCursorPage(extendedDataset, {
			filter: "income",
			period: "nov-2026",
		});
		expect(incomeBank.items.every((tx) => tx.type === "income")).toBe(true);
		expect(incomeBank.items).toHaveLength(4);

		const ewalletNov = queryLedgerCursorPage(extendedDataset, {
			filter: "ewallet",
			period: "nov-2026",
		});
		expect(ewalletNov.items.map((x) => x.id)).toEqual(["tx-6"]);

		const ewalletYtd = queryLedgerCursorPage(extendedDataset, {
			filter: "ewallet",
			period: "ytd-2026",
		});
		expect(ewalletYtd.items.map((x) => x.id)).toEqual(["tx-6", "tx-oct-1"]);
	});

	it("maintains zero duplicate or skipped rows during live inserts and deletes before Load More", () => {
		const initialPage = queryLedgerCursorPage(INITIAL_TRANSACTIONS, { limit: 5 });
		expect(initialPage.items.map((t) => t.id)).toEqual(["tx-1", "tx-2", "tx-3", "tx-4", "tx-5"]);

		// Simulate live insert at top AND delete of an earlier row while page 1 is open
		const liveInsert = makeTx("tx-live-top", "2026-11-29T12:00:00.000Z", {
			title: "New Instant Retainer",
		});
		const mutatedDataset = [liveInsert, ...INITIAL_TRANSACTIONS.filter((tx) => tx.id !== "tx-2")];

		const reconciled = reconcileLedgerWindow(
			mutatedDataset,
			initialPage.items,
			initialPage.nextCursor,
			{ limit: 5 },
		);

		expect(reconciled.items.map((t) => t.id)).toEqual([
			"tx-live-top",
			"tx-1",
			"tx-3",
			"tx-4",
			"tx-5",
		]);
		expect(reconciled.hasMore).toBe(true);

		const nextBatch = queryLedgerCursorPage(mutatedDataset, {
			cursor: reconciled.nextCursor,
			limit: 5,
		});
		// Next item MUST be tx-6 (not tx-5 duplicated and not tx-7 skipped!)
		expect(nextBatch.items.map((t) => t.id)).toEqual(["tx-6", "tx-7", "tx-8", "tx-9", "tx-10"]);

		const appended = appendCursorBatch(reconciled.items, nextBatch.items);
		const finalBatch = queryLedgerCursorPage(mutatedDataset, {
			cursor: nextBatch.nextCursor,
			limit: 5,
		});
		const complete = appendCursorBatch(appended, finalBatch.items);

		expect(complete.map((t) => t.id)).toEqual([
			"tx-live-top",
			"tx-1",
			"tx-3",
			"tx-4",
			"tx-5",
			"tx-6",
			"tx-7",
			"tx-8",
			"tx-9",
			"tx-10",
			"tx-11",
			"tx-12",
		]);
	});

	it("exports CSV with quote escaping and spreadsheet formula neutralization", () => {
		expect(formatCsvCell('Client "Alpha"')).toBe('"Client ""Alpha"""');
		expect(formatCsvCell("=cmd|'/C calc'!A0")).toBe("\"'=cmd|'/C calc'!A0\"");
		expect(formatCsvCell("+1234")).toBe('"\'+1234"');
		expect(formatCsvCell("-1234")).toBe('"\'-1234"');
		expect(formatCsvCell("@SUM(A1)")).toBe('"\'@SUM(A1)"');
		expect(formatCsvCell(-450)).toBe("-450");

		const csv = exportTransactionsToCsv([
			makeTx("csv-1", "2026-11-20T09:00:00Z", {
				title: '=HYPERLINK("http://evil.example","Click")',
				category: 'SaaS "Core"',
				method: "Card",
				type: "expense",
				amount: 320,
			}),
			makeTx("csv-2", "2026-11-21T09:00:00Z", {
				title: "Studio Retainer",
				category: "Client Retainer",
				method: "Bank Transfer",
				type: "income",
				amount: 4500,
			}),
		]);

		const lines = csv.split("\n");
		expect(lines).toHaveLength(3);
		expect(lines[0]).toBe("Date,Title,Category,Method,Type,Amount(USD)");
		expect(lines[1]).toBe(
			'"Nov 20, 2026","\'=HYPERLINK(""http://evil.example"",""Click"")","SaaS ""Core""","Card","expense",-320',
		);
		expect(lines[2]).toBe(
			'"Nov 20, 2026","Studio Retainer","Client Retainer","Bank Transfer","income",4500',
		);
		expect(exportTransactionsToCsv([])).toBe("Date,Title,Category,Method,Type,Amount(USD)");
	});
});
