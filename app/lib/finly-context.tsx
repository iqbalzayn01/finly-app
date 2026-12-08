import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { toast } from "~/components/ui/toast";
import {
	type BankFeedItem,
	type ClientItem,
	type CurrencyCode,
	INITIAL_BANK_FEEDS,
	INITIAL_CLIENTS,
	INITIAL_INVOICES,
	INITIAL_NOTIFICATIONS,
	INITIAL_TRANSACTIONS,
	INITIAL_WORKSPACES,
	type InvoiceItem,
	type InvoiceStatus,
	type NotificationItem,
	type PaymentMethod,
	type ThemePreference,
	type TransactionItem,
	type TransactionType,
	type Workspace,
	type WorkspaceRole,
} from "./finly-data";

interface ThemeContextValue {
	theme: ThemePreference;
	resolvedTheme: "light" | "dark";
	setTheme: (next: ThemePreference) => void;
	toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<ThemePreference>("light");
	const [systemTheme, setSystemTheme] = useState<"light" | "dark">("light");

	useEffect(() => {
		const stored = window.localStorage.getItem("finly-theme") as ThemePreference | null;
		if (stored === "light" || stored === "dark" || stored === "system") {
			setThemeState(stored);
		} else if (document.documentElement.classList.contains("dark")) {
			setThemeState("dark");
		}
		const mql = window.matchMedia("(prefers-color-scheme: dark)");
		setSystemTheme(mql.matches ? "dark" : "light");
		const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? "dark" : "light");
		mql.addEventListener("change", handler);
		return () => mql.removeEventListener("change", handler);
	}, []);

	const resolvedTheme: "light" | "dark" = theme === "system" ? systemTheme : theme;

	useEffect(() => {
		const root = document.documentElement;
		root.classList.toggle("dark", resolvedTheme === "dark");
		window.localStorage.setItem("finly-theme", theme);
	}, [resolvedTheme, theme]);

	const setTheme = useCallback((next: ThemePreference) => {
		setThemeState(next);
	}, []);

	const toggleTheme = useCallback(() => {
		setThemeState((prev) => {
			const effective = prev === "system" ? systemTheme : prev;
			return effective === "dark" ? "light" : "dark";
		});
	}, [systemTheme]);

	const value = useMemo(
		() => ({ theme, resolvedTheme, setTheme, toggleTheme }),
		[theme, resolvedTheme, setTheme, toggleTheme],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
	return ctx;
}

export interface AddTransactionInput {
	type: TransactionType;
	amount: number;
	title: string;
	category: string;
	date: string;
	method: PaymentMethod;
	account: string;
	invoiceId?: string;
	note?: string;
	recurring?: boolean;
}

interface FinlyContextValue {
	workspaces: Workspace[];
	activeWorkspace: Workspace;
	setActiveWorkspaceId: (id: string) => void;
	createWorkspace: (name: string, role: WorkspaceRole, currency: CurrencyCode) => void;
	updateActiveWorkspace: (patch: Partial<Workspace>) => void;

	transactions: TransactionItem[];
	addTransaction: (input: AddTransactionInput) => void;
	updateTransaction: (id: string, patch: Partial<TransactionItem>) => void;
	deleteTransaction: (id: string) => void;

	invoices: InvoiceItem[];
	saveInvoice: (invoice: InvoiceItem) => void;
	markInvoiceStatus: (id: string, status: InvoiceStatus) => void;
	sendInvoiceReminders: () => void;

	clients: ClientItem[];
	addClient: (client: Omit<ClientItem, "id" | "recentInvoices">) => void;

	notifications: NotificationItem[];
	unreadCount: number;
	markNotificationRead: (id: string) => void;
	markAllNotificationsRead: () => void;

	planTier: "STARTER" | "PRO" | "TEAM";
	setPlanTier: (tier: "STARTER" | "PRO" | "TEAM") => void;

	bankFeeds: BankFeedItem[];
	reconnectFeed: (id: string) => void;

	quickEntryOpen: boolean;
	openQuickEntry: (editingTx?: TransactionItem | null) => void;
	closeQuickEntry: () => void;
	editingTransaction: TransactionItem | null;

	upgradeModalOpen: boolean;
	setUpgradeModalOpen: (open: boolean) => void;

	emptyMode: boolean;
	setEmptyMode: (empty: boolean) => void;

	settingsFlags: {
		autoReserveVat: boolean;
		autoCurrencyConversion: boolean;
		twoFactorEnabled: boolean;
		autoPostPaidInvoices: boolean;
	};
	toggleSettingFlag: (
		key: "autoReserveVat" | "autoCurrencyConversion" | "twoFactorEnabled" | "autoPostPaidInvoices",
	) => void;
}

const FinlyContext = createContext<FinlyContextValue | null>(null);

export function FinlyProvider({ children }: { children: React.ReactNode }) {
	const [workspaces, setWorkspaces] = useState<Workspace[]>(INITIAL_WORKSPACES);
	const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(INITIAL_WORKSPACES[0].id);
	const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
	const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
	const [clients, setClients] = useState<ClientItem[]>(INITIAL_CLIENTS);
	const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
	const [bankFeeds, setBankFeeds] = useState<BankFeedItem[]>(INITIAL_BANK_FEEDS);

	const [quickEntryOpen, setQuickEntryOpen] = useState(false);
	const [editingTransaction, setEditingTransaction] = useState<TransactionItem | null>(null);
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
	const [emptyMode, setEmptyMode] = useState(false);
	const [planTier, setPlanTier] = useState<"STARTER" | "PRO" | "TEAM">("STARTER");

	const [settingsFlags, setSettingsFlags] = useState({
		autoReserveVat: true,
		autoCurrencyConversion: true,
		twoFactorEnabled: true,
		autoPostPaidInvoices: true,
	});

	const activeWorkspace = useMemo(
		() => workspaces.find((w) => w.id === activeWorkspaceId) ?? workspaces[0],
		[workspaces, activeWorkspaceId],
	);

	const createWorkspace = useCallback(
		(name: string, role: WorkspaceRole, currency: CurrencyCode) => {
			const clean = name.trim() || "Studio Workspace";
			const initials = clean
				.split(/\s+/)
				.slice(0, 2)
				.map((part) => part[0]?.toUpperCase() ?? "")
				.join("");
			const newWs: Workspace = {
				id: `ws-${Date.now()}`,
				name: clean,
				initials: initials || "FS",
				role,
				planBadge: `${role} · ${currency}`,
				subtitle: `${clean} · ${role}`,
				currency,
				taxRateLabel: role === "Personal" ? "0% · Personal" : "11% VAT · Prefix #FNL-2026-",
				invoicePrefix: "#FNL-2026-",
				ownerEmail: "nadia.putri@studio.id",
			};
			setWorkspaces((prev) => [...prev, newWs]);
			setActiveWorkspaceId(newWs.id);
			toast.add({
				title: `Switched to ${clean}`,
				description: `${role} workspace initialized in ${currency}.`,
				type: "success",
			});
		},
		[],
	);

	const updateActiveWorkspace = useCallback(
		(patch: Partial<Workspace>) => {
			setWorkspaces((prev) =>
				prev.map((w) => (w.id === activeWorkspaceId ? { ...w, ...patch } : w)),
			);
		},
		[activeWorkspaceId],
	);

	const openQuickEntry = useCallback((tx: TransactionItem | null = null) => {
		setEditingTransaction(tx);
		setQuickEntryOpen(true);
	}, []);

	const closeQuickEntry = useCallback(() => {
		setQuickEntryOpen(false);
		setEditingTransaction(null);
	}, []);

	const addTransaction = useCallback((input: AddTransactionInput) => {
		const now = Date.now();
		const id = `tx-${now}-${Math.random().toString(36).slice(2, 6)}`;
		const vatAmount = (input.amount * 0.11).toFixed(2);
		const newTx: TransactionItem = {
			id,
			createdAt: new Date(now).toISOString(),
			title: input.title.trim() || "Untitled Entry",
			category:
				input.category.trim() ||
				(input.type === "income" ? "Client Retainer" : "Studio & Operations"),
			date: input.date || "Nov 29, 2026",
			shortDate: (input.date || "Nov 29, 2026").replace(", 2026", ""),
			timestamp: `${input.method} · ${input.date || "Nov 29, 2026"} · Just now`,
			type: input.type,
			method: input.method,
			amount: input.amount,
			account: input.account || "Wise USD (···· 9104)",
			invoiceId: input.invoiceId || undefined,
			vatReserve:
				input.type === "income" ? `$${vatAmount} auto-allocated` : `$${vatAmount} deductible`,
			note: input.note?.trim() || "Logged via Quick Entry drawer.",
			recurring: input.recurring ? "Monthly" : undefined,
		};

		setTransactions((prev) => [newTx, ...prev]);
		setEmptyMode(false);
		toast.add({
			title: "Transaction saved",
			description: `${newTx.title} (${newTx.type === "income" ? "+" : "-"}$${newTx.amount.toLocaleString()})`,
			type: "success",
			actionProps: {
				children: "Undo",
				onClick: () => {
					setTransactions((prev) => prev.filter((item) => item.id !== id));
				},
			},
		});
	}, []);

	const updateTransaction = useCallback((id: string, patch: Partial<TransactionItem>) => {
		setTransactions((prev) => prev.map((tx) => (tx.id === id ? { ...tx, ...patch } : tx)));
		toast.add({
			title: "Entry updated",
			description: "Ledger record changes saved.",
			type: "success",
		});
	}, []);

	const deleteTransaction = useCallback((id: string) => {
		let removed: TransactionItem | undefined;
		setTransactions((prev) => {
			removed = prev.find((tx) => tx.id === id);
			return prev.filter((tx) => tx.id !== id);
		});
		toast.add({
			title: "Entry removed",
			description: removed ? removed.title : "Transaction deleted from ledger.",
			type: "info",
			actionProps: removed
				? {
						children: "Undo",
						onClick: () => {
							if (removed) {
								const restored = removed;
								setTransactions((prev) => [restored, ...prev]);
							}
						},
					}
				: undefined,
		});
	}, []);

	const saveInvoice = useCallback((invoice: InvoiceItem) => {
		setInvoices((prev) => {
			const exists = prev.some((i) => i.id === invoice.id);
			if (exists) {
				return prev.map((i) => (i.id === invoice.id ? invoice : i));
			}
			return [invoice, ...prev];
		});
		toast.add({
			title: `Invoice ${invoice.number} saved`,
			description: `${invoice.clientName} · ${invoice.status.toUpperCase()}`,
			type: "success",
		});
	}, []);

	const markInvoiceStatus = useCallback((id: string, status: InvoiceStatus) => {
		setInvoices((prev) =>
			prev.map((inv) =>
				inv.id === id
					? {
							...inv,
							status,
							timelineLabel:
								status === "paid" ? `Paid today · ${inv.clientEmail}` : inv.timelineLabel,
						}
					: inv,
			),
		);
		toast.add({
			title: `Invoice marked ${status}`,
			description: "Pipeline & ledger summary updated.",
			type: "success",
		});
	}, []);

	const sendInvoiceReminders = useCallback(() => {
		toast.add({
			title: "Reminders queued",
			description: "Automated follow-up emails dispatched for overdue invoices.",
			type: "success",
		});
	}, []);

	const addClient = useCallback((client: Omit<ClientItem, "id" | "recentInvoices">) => {
		const newClient: ClientItem = {
			...client,
			id: `cl-${Date.now()}`,
			recentInvoices: [],
		};
		setClients((prev) => [newClient, ...prev]);
		toast.add({
			title: `${client.name} added`,
			description: `${client.city} · ${client.email}`,
			type: "success",
		});
	}, []);

	const markNotificationRead = useCallback((id: string) => {
		setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
	}, []);

	const markAllNotificationsRead = useCallback(() => {
		setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
		toast.add({
			title: "Notifications cleared",
			description: "All alerts marked as read.",
			type: "info",
		});
	}, []);

	const unreadCount = useMemo(() => notifications.filter((n) => n.unread).length, [notifications]);

	const reconnectFeed = useCallback((id: string) => {
		setBankFeeds((prev) =>
			prev.map((feed) =>
				feed.id === id
					? {
							...feed,
							status: "healthy",
							badgeLabel: "• Healthy",
							description:
								"Account ···· 4821 · Reconnected and syncing Business Checking every 15 mins.",
							actionLabel: "Last synced just now",
							lastSynced: "Just now",
						}
					: feed,
			),
		);
		toast.add({
			title: "BCA Checking reconnected",
			description: "Bank feed resumed · 32 offline entries verified.",
			type: "success",
		});
	}, []);

	const toggleSettingFlag = useCallback(
		(
			key:
				| "autoReserveVat"
				| "autoCurrencyConversion"
				| "twoFactorEnabled"
				| "autoPostPaidInvoices",
		) => {
			setSettingsFlags((prev) => ({ ...prev, [key]: !prev[key] }));
		},
		[],
	);

	const value = useMemo<FinlyContextValue>(
		() => ({
			workspaces,
			activeWorkspace,
			setActiveWorkspaceId,
			createWorkspace,
			updateActiveWorkspace,
			transactions,
			addTransaction,
			updateTransaction,
			deleteTransaction,
			invoices,
			saveInvoice,
			markInvoiceStatus,
			sendInvoiceReminders,
			clients,
			addClient,
			notifications,
			unreadCount,
			markNotificationRead,
			markAllNotificationsRead,
			planTier,
			setPlanTier,
			bankFeeds,
			reconnectFeed,
			quickEntryOpen,
			openQuickEntry,
			closeQuickEntry,
			editingTransaction,
			upgradeModalOpen,
			setUpgradeModalOpen,
			emptyMode,
			setEmptyMode,
			settingsFlags,
			toggleSettingFlag,
		}),
		[
			workspaces,
			activeWorkspace,
			createWorkspace,
			updateActiveWorkspace,
			transactions,
			addTransaction,
			updateTransaction,
			deleteTransaction,
			invoices,
			saveInvoice,
			markInvoiceStatus,
			sendInvoiceReminders,
			clients,
			addClient,
			notifications,
			unreadCount,
			markNotificationRead,
			markAllNotificationsRead,
			planTier,
			bankFeeds,
			reconnectFeed,
			quickEntryOpen,
			openQuickEntry,
			closeQuickEntry,
			editingTransaction,
			upgradeModalOpen,
			emptyMode,
			settingsFlags,
			toggleSettingFlag,
		],
	);

	return <FinlyContext.Provider value={value}>{children}</FinlyContext.Provider>;
}

export function useFinly() {
	const ctx = useContext(FinlyContext);
	if (!ctx) throw new Error("useFinly must be used within FinlyProvider");
	return ctx;
}
