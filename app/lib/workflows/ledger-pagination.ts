import type { TransactionItem } from "~/lib/finly-data";

export interface LedgerCursor {
	createdAt: string;
	id: string;
}

export interface CursorPage<T> {
	items: T[];
	nextCursor: LedgerCursor | null;
	hasMore: boolean;
}

export type LedgerFilterChip = "all" | "income" | "expense" | "bank" | "card" | "ewallet";
export type LedgerPeriodScope = "all" | "nov-2026" | "ytd-2026";

export interface LedgerQueryOptions {
	filter?: LedgerFilterChip;
	query?: string;
	period?: LedgerPeriodScope;
	cursor?: LedgerCursor | null;
	limit?: number;
}

export const DEFAULT_LEDGER_BATCH_SIZE = 10;

const timestampCache = new Map<string, number>();

function parseTimestampMs(iso: string): number {
	const cached = timestampCache.get(iso);
	if (cached !== undefined) return cached;
	const parsed = Date.parse(iso);
	const ms = Number.isNaN(parsed) ? 0 : parsed;
	if (timestampCache.size >= 2000) {
		timestampCache.clear();
	}
	timestampCache.set(iso, ms);
	return ms;
}

/** Deterministic descending comparator on composite `(createdAt, id)` keys. */
export function compareLedgerItemsDesc(
	a: Pick<TransactionItem, "createdAt" | "id">,
	b: Pick<TransactionItem, "createdAt" | "id">,
): number {
	const timeDiff = parseTimestampMs(b.createdAt) - parseTimestampMs(a.createdAt);
	if (timeDiff !== 0) return timeDiff;
	if (a.createdAt !== b.createdAt) {
		return b.createdAt.localeCompare(a.createdAt);
	}
	return b.id.localeCompare(a.id);
}

/** Returns true when a transaction matches the active filter chip, period, and search query. */
export function matchesLedgerFilters(
	tx: TransactionItem,
	{
		filter = "all",
		query = "",
		period = "all",
	}: Pick<LedgerQueryOptions, "filter" | "query" | "period">,
): boolean {
	if (filter === "income" && tx.type !== "income") return false;
	if (filter === "expense" && tx.type !== "expense") return false;
	if (filter === "bank" && tx.method !== "Bank Transfer") return false;
	if (filter === "card" && tx.method !== "Card") return false;
	if (filter === "ewallet" && tx.method !== "E-Wallet") return false;

	if (period === "nov-2026") {
		const isNov2026 =
			tx.createdAt.startsWith("2026-11") || (tx.date.includes("Nov") && tx.date.includes("2026"));
		if (!isNov2026) return false;
	} else if (period === "ytd-2026") {
		const is2026 = tx.createdAt.startsWith("2026-") || tx.date.includes("2026");
		if (!is2026) return false;
	}

	const trimmedQuery = query.trim().toLowerCase();
	if (!trimmedQuery) return true;

	return (
		tx.title.toLowerCase().includes(trimmedQuery) ||
		tx.category.toLowerCase().includes(trimmedQuery) ||
		(tx.invoiceId?.toLowerCase().includes(trimmedQuery) ?? false) ||
		tx.method.toLowerCase().includes(trimmedQuery) ||
		tx.account.toLowerCase().includes(trimmedQuery)
	);
}

/** Filters transactions and sorts descending by composite `(createdAt, id)` key. */
export function filterAndSortTransactions(
	transactions: readonly TransactionItem[],
	options: Pick<LedgerQueryOptions, "filter" | "query" | "period"> = {},
): TransactionItem[] {
	return transactions
		.filter((tx) => matchesLedgerFilters(tx, options))
		.sort(compareLedgerItemsDesc);
}

/**
 * Queries one cursor page using `(createdAt, id)` keyset pagination and `limit + 1`
 * lookahead for `hasMore` without computing a total `COUNT(*)`.
 */
export function queryLedgerCursorPage(
	transactions: readonly TransactionItem[],
	options: LedgerQueryOptions = {},
): CursorPage<TransactionItem> {
	const limit = Math.max(1, Math.min(100, Math.floor(options.limit ?? DEFAULT_LEDGER_BATCH_SIZE)));
	const sorted = filterAndSortTransactions(transactions, options);
	const cursor = options.cursor ?? null;

	const afterCursor = cursor
		? sorted.filter((item) => compareLedgerItemsDesc(item, cursor) > 0)
		: sorted;

	const lookahead = afterCursor.slice(0, limit + 1);
	const hasMore = lookahead.length > limit;
	const items = hasMore ? lookahead.slice(0, limit) : lookahead;
	const lastItem = items[items.length - 1];

	return {
		items,
		nextCursor: hasMore && lastItem ? { createdAt: lastItem.createdAt, id: lastItem.id } : null,
		hasMore,
	};
}

/** Appends a newly fetched cursor batch while guarding against duplicate IDs. */
export function appendCursorBatch(
	currentItems: readonly TransactionItem[],
	nextBatch: readonly TransactionItem[],
): TransactionItem[] {
	if (nextBatch.length === 0) return [...currentItems];
	const seenIds = new Set(currentItems.map((item) => item.id));
	const uniqueNew = nextBatch.filter((item) => !seenIds.has(item.id));
	return uniqueNew.length === 0 ? [...currentItems] : [...currentItems, ...uniqueNew];
}

/**
 * Reconciles the already-loaded cursor window after live inserts, edits, or deletes
 * without shifting cursor boundaries or introducing duplicate/skipped rows.
 */
export function reconcileLedgerWindow(
	transactions: readonly TransactionItem[],
	previousItems: readonly TransactionItem[],
	previousNextCursor: LedgerCursor | null,
	options: Omit<LedgerQueryOptions, "cursor"> = {},
): CursorPage<TransactionItem> {
	const limit = Math.max(1, Math.min(100, Math.floor(options.limit ?? DEFAULT_LEDGER_BATCH_SIZE)));
	const sorted = filterAndSortTransactions(transactions, options);

	if (previousItems.length === 0) {
		return queryLedgerCursorPage(transactions, { ...options, limit, cursor: null });
	}

	const sortedIds = new Set(sorted.map((item) => item.id));
	let lastVisibleExisting: TransactionItem | undefined;
	for (let i = previousItems.length - 1; i >= 0; i -= 1) {
		const item = previousItems[i];
		if (item && sortedIds.has(item.id)) {
			lastVisibleExisting = item;
			break;
		}
	}
	const boundaryCursor: LedgerCursor | null = lastVisibleExisting
		? { createdAt: lastVisibleExisting.createdAt, id: lastVisibleExisting.id }
		: previousNextCursor;

	if (!boundaryCursor) {
		return queryLedgerCursorPage(transactions, { ...options, limit, cursor: null });
	}

	const windowItems: TransactionItem[] = [];
	let hasMore = false;
	for (const item of sorted) {
		if (compareLedgerItemsDesc(item, boundaryCursor) <= 0) {
			windowItems.push(item);
		} else {
			hasMore = true;
		}
	}

	if (windowItems.length === 0 && hasMore) {
		return queryLedgerCursorPage(transactions, { ...options, limit, cursor: null });
	}

	const tailItem = windowItems[windowItems.length - 1];

	return {
		items: windowItems,
		nextCursor: hasMore
			? tailItem
				? { createdAt: tailItem.createdAt, id: tailItem.id }
				: boundaryCursor
			: null,
		hasMore,
	};
}

const CSV_FORMULA_PREFIX_RE = /^[=+\-@\t\r]/;

export function formatCsvCell(value: string | number): string {
	if (typeof value === "number") {
		return Number.isFinite(value) ? String(value) : "0";
	}
	const safe = CSV_FORMULA_PREFIX_RE.test(value) ? `'${value}` : value;
	return `"${safe.replace(/"/g, '""')}"`;
}

export function exportTransactionsToCsv(rows: readonly TransactionItem[]): string {
	const header = "Date,Title,Category,Method,Type,Amount(USD)";
	const body = rows.map((t) => {
		const signedAmount = t.type === "income" ? t.amount : -t.amount;
		return [
			formatCsvCell(t.date),
			formatCsvCell(t.title),
			formatCsvCell(t.category),
			formatCsvCell(t.method),
			formatCsvCell(t.type),
			formatCsvCell(signedAmount),
		].join(",");
	});
	return [header, ...body].join("\n");
}
