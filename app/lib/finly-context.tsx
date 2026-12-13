import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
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

type ThemeActionsValue = Pick<ThemeContextValue, "setTheme" | "toggleTheme">;

const ThemeContext = createContext<ThemeContextValue | null>(null);
const ThemeActionsContext = createContext<ThemeActionsValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
	const [theme, setThemeState] = useState<ThemePreference>("light");
	const [systemTheme, setSystemTheme] = useState<"light" | "dark">("light");
	const systemThemeRef = useRef(systemTheme);
	systemThemeRef.current = systemTheme;
	const hasHydratedRef = useRef(false);

	useEffect(() => {
		const stored = window.localStorage.getItem("finly-theme") as ThemePreference | null;
		if (stored === "light" || stored === "dark" || stored === "system") {
			setThemeState(stored);
		} else if (document.documentElement.classList.contains("dark")) {
			setThemeState("dark");
		}
		hasHydratedRef.current = true;
		const mql = window.matchMedia("(prefers-color-scheme: dark)");
		setSystemTheme(mql.matches ? "dark" : "light");
		const handler = (e: MediaQueryListEvent) => setSystemTheme(e.matches ? "dark" : "light");
		mql.addEventListener("change", handler);
		return () => mql.removeEventListener("change", handler);
	}, []);

	const resolvedTheme: "light" | "dark" = theme === "system" ? systemTheme : theme;

	useEffect(() => {
		if (!hasHydratedRef.current) return;
		const root = document.documentElement;
		root.classList.toggle("dark", resolvedTheme === "dark");
		window.localStorage.setItem("finly-theme", theme);
	}, [resolvedTheme, theme]);

	const setTheme = useCallback((next: ThemePreference) => {
		setThemeState(next);
	}, []);

	const toggleTheme = useCallback(() => {
		setThemeState((prev) => {
			const effective = prev === "system" ? systemThemeRef.current : prev;
			return effective === "dark" ? "light" : "dark";
		});
	}, []);

	const actions = useMemo(() => ({ setTheme, toggleTheme }), [setTheme, toggleTheme]);
	const value = useMemo(
		() => ({ theme, resolvedTheme, setTheme, toggleTheme }),
		[theme, resolvedTheme, setTheme, toggleTheme],
	);

	return (
		<ThemeActionsContext.Provider value={actions}>
			<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
		</ThemeActionsContext.Provider>
	);
}

export function useTheme() {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
	return ctx;
}

export function useThemeActions() {
	const ctx = useContext(ThemeActionsContext);
	if (!ctx) throw new Error("useThemeActions must be used within ThemeProvider");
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

export type PlanTier = "STARTER" | "PRO" | "TEAM";

export interface SettingsFlags {
	autoReserveVat: boolean;
	autoCurrencyConversion: boolean;
	twoFactorEnabled: boolean;
	autoPostPaidInvoices: boolean;
}

export type SettingFlagKey = keyof SettingsFlags;

export interface FinlyActionsValue {
	setActiveWorkspaceId: (id: string) => void;
	createWorkspace: (name: string, role: WorkspaceRole, currency: CurrencyCode) => void;
	updateActiveWorkspace: (patch: Partial<Workspace>) => void;
	addTransaction: (input: AddTransactionInput) => void;
	updateTransaction: (id: string, patch: Partial<TransactionItem>) => void;
	deleteTransaction: (id: string) => void;
	saveInvoice: (invoice: InvoiceItem) => void;
	markInvoiceStatus: (id: string, status: InvoiceStatus) => void;
	sendInvoiceReminders: () => void;
	addClient: (client: Omit<ClientItem, "id" | "recentInvoices">) => void;
	openQuickEntry: (editingTx?: TransactionItem | null) => void;
	closeQuickEntry: () => void;
	setUpgradeModalOpen: (open: boolean) => void;
	setPlanTier: (tier: PlanTier) => void;
	setEmptyMode: (empty: boolean) => void;
	markNotificationRead: (id: string) => void;
	markAllNotificationsRead: () => void;
	reconnectFeed: (id: string) => void;
	syncFeed: (id: string) => void;
	toggleSettingFlag: (key: SettingFlagKey) => void;
	signOutSession: () => void;
	signInSession: () => void;
}

export interface FinlyOverlayState {
	quickEntryOpen: boolean;
	editingTransaction: TransactionItem | null;
	upgradeModalOpen: boolean;
}

export interface FinlyNotificationsState {
	notifications: NotificationItem[];
	unreadCount: number;
}

export interface FinlyWorkspaceState {
	workspaces: Workspace[];
	activeWorkspace: Workspace;
}

export interface FinlyAppMetaState {
	planTier: PlanTier;
	emptyMode: boolean;
	isAuthenticated: boolean;
	bankFeeds: BankFeedItem[];
	settingsFlags: SettingsFlags;
}

interface FinlyContextValue
	extends FinlyActionsValue,
		FinlyOverlayState,
		FinlyNotificationsState,
		FinlyWorkspaceState,
		FinlyAppMetaState {
	transactions: TransactionItem[];
	invoices: InvoiceItem[];
	clients: ClientItem[];
}

const FinlyActionsContext = createContext<FinlyActionsValue | null>(null);
const FinlyOverlayContext = createContext<FinlyOverlayState | null>(null);
const FinlyNotificationsContext = createContext<FinlyNotificationsState | null>(null);
const FinlyWorkspaceContext = createContext<FinlyWorkspaceState | null>(null);
const FinlyTransactionsContext = createContext<TransactionItem[] | null>(null);
const FinlyInvoicesContext = createContext<InvoiceItem[] | null>(null);
const FinlyClientsContext = createContext<ClientItem[] | null>(null);
const FinlyAppMetaContext = createContext<FinlyAppMetaState | null>(null);

export function FinlyProvider({ children }: { children: React.ReactNode }) {
	const [workspaces, setWorkspaces] = useState<Workspace[]>(INITIAL_WORKSPACES);
	const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>(INITIAL_WORKSPACES[0].id);
	const activeWorkspaceIdRef = useRef(activeWorkspaceId);
	activeWorkspaceIdRef.current = activeWorkspaceId;

	const [transactions, setTransactions] = useState<TransactionItem[]>(INITIAL_TRANSACTIONS);
	const transactionsRef = useRef(transactions);
	transactionsRef.current = transactions;
	const [invoices, setInvoices] = useState<InvoiceItem[]>(INITIAL_INVOICES);
	const [clients, setClients] = useState<ClientItem[]>(INITIAL_CLIENTS);
	const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
	const [bankFeeds, setBankFeeds] = useState<BankFeedItem[]>(INITIAL_BANK_FEEDS);

	const [quickEntryOpen, setQuickEntryOpen] = useState(false);
	const [editingTransaction, setEditingTransaction] = useState<TransactionItem | null>(null);
	const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);
	const [emptyMode, setEmptyMode] = useState(false);
	const [isAuthenticated, setIsAuthenticated] = useState(true);
	const [planTier, setPlanTier] = useState<PlanTier>("STARTER");

	const [settingsFlags, setSettingsFlags] = useState<SettingsFlags>({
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

	const updateActiveWorkspace = useCallback((patch: Partial<Workspace>) => {
		const targetId = activeWorkspaceIdRef.current;
		setWorkspaces((prev) => prev.map((w) => (w.id === targetId ? { ...w, ...patch } : w)));
	}, []);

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
			shortDate: (input.date || "Nov 29, 2026").replace(/,\s*\d{4}$/, ""),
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
		const removed = transactionsRef.current.find((tx) => tx.id === id);
		setTransactions((prev) => prev.filter((tx) => tx.id !== id));
		toast.add({
			title: "Entry removed",
			description: removed ? removed.title : "Transaction deleted from ledger.",
			type: "info",
			actionProps: removed
				? {
						children: "Undo",
						onClick: () => {
							setTransactions((prev) =>
								prev.some((tx) => tx.id === removed.id) ? prev : [removed, ...prev],
							);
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

	const unreadCount = useMemo(() => {
		let count = 0;
		for (const n of notifications) {
			if (n.unread) count += 1;
		}
		return count;
	}, [notifications]);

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
							actionLabel: "Sync Now",
							lastSynced: "Just now",
						}
					: feed,
			),
		);
		toast.add({
			title: "BCA Business Checking reconnected",
			description: "Bank feed resumed · 32 offline entries verified.",
			type: "success",
		});
	}, []);

	const syncFeed = useCallback((id: string) => {
		setBankFeeds((prev) =>
			prev.map((feed) =>
				feed.id === id
					? {
							...feed,
							description: `${feed.description.replace(/Last synced [^·]+·/, "Last synced just now ·")}`,
							lastSynced: "Just now",
						}
					: feed,
			),
		);
		toast.add({
			title: "Feed synced",
			description: "International wires and balance ledger verified just now.",
			type: "success",
		});
	}, []);

	const signOutSession = useCallback(() => {
		setIsAuthenticated(false);
		toast.add({
			title: "Signed out of Nadia Putri",
			description: "Switched to Guest Session. Sign back in anytime from Account.",
			type: "info",
		});
	}, []);

	const signInSession = useCallback(() => {
		setIsAuthenticated(true);
	}, []);

	const toggleSettingFlag = useCallback((key: SettingFlagKey) => {
		setSettingsFlags((prev) => ({ ...prev, [key]: !prev[key] }));
	}, []);

	// Actions object has [] dependencies — never triggers re-renders across the tree.
	const actionsValue = useMemo<FinlyActionsValue>(
		() => ({
			setActiveWorkspaceId,
			createWorkspace,
			updateActiveWorkspace,
			addTransaction,
			updateTransaction,
			deleteTransaction,
			saveInvoice,
			markInvoiceStatus,
			sendInvoiceReminders,
			addClient,
			openQuickEntry,
			closeQuickEntry,
			setUpgradeModalOpen,
			setPlanTier,
			setEmptyMode,
			markNotificationRead,
			markAllNotificationsRead,
			reconnectFeed,
			syncFeed,
			toggleSettingFlag,
			signOutSession,
			signInSession,
		}),
		[
			createWorkspace,
			updateActiveWorkspace,
			addTransaction,
			updateTransaction,
			deleteTransaction,
			saveInvoice,
			markInvoiceStatus,
			sendInvoiceReminders,
			addClient,
			openQuickEntry,
			closeQuickEntry,
			markNotificationRead,
			markAllNotificationsRead,
			reconnectFeed,
			syncFeed,
			toggleSettingFlag,
			signOutSession,
			signInSession,
		],
	);

	const overlayValue = useMemo<FinlyOverlayState>(
		() => ({ quickEntryOpen, editingTransaction, upgradeModalOpen }),
		[quickEntryOpen, editingTransaction, upgradeModalOpen],
	);

	const notificationsValue = useMemo<FinlyNotificationsState>(
		() => ({ notifications, unreadCount }),
		[notifications, unreadCount],
	);

	const workspaceValue = useMemo<FinlyWorkspaceState>(
		() => ({ workspaces, activeWorkspace }),
		[workspaces, activeWorkspace],
	);

	const metaValue = useMemo<FinlyAppMetaState>(
		() => ({ planTier, emptyMode, isAuthenticated, bankFeeds, settingsFlags }),
		[planTier, emptyMode, isAuthenticated, bankFeeds, settingsFlags],
	);

	return (
		<FinlyActionsContext.Provider value={actionsValue}>
			<FinlyWorkspaceContext.Provider value={workspaceValue}>
				<FinlyAppMetaContext.Provider value={metaValue}>
					<FinlyTransactionsContext.Provider value={transactions}>
						<FinlyInvoicesContext.Provider value={invoices}>
							<FinlyClientsContext.Provider value={clients}>
								<FinlyNotificationsContext.Provider value={notificationsValue}>
									<FinlyOverlayContext.Provider value={overlayValue}>
										{children}
									</FinlyOverlayContext.Provider>
								</FinlyNotificationsContext.Provider>
							</FinlyClientsContext.Provider>
						</FinlyInvoicesContext.Provider>
					</FinlyTransactionsContext.Provider>
				</FinlyAppMetaContext.Provider>
			</FinlyWorkspaceContext.Provider>
		</FinlyActionsContext.Provider>
	);
}

export function useFinlyActions(): FinlyActionsValue {
	const ctx = useContext(FinlyActionsContext);
	if (!ctx) throw new Error("useFinlyActions must be used within FinlyProvider");
	return ctx;
}

export function useFinlyOverlays(): FinlyOverlayState {
	const ctx = useContext(FinlyOverlayContext);
	if (!ctx) throw new Error("useFinlyOverlays must be used within FinlyProvider");
	return ctx;
}

export function useFinlyNotifications(): FinlyNotificationsState {
	const ctx = useContext(FinlyNotificationsContext);
	if (!ctx) throw new Error("useFinlyNotifications must be used within FinlyProvider");
	return ctx;
}

export function useFinlyWorkspace(): FinlyWorkspaceState {
	const ctx = useContext(FinlyWorkspaceContext);
	if (!ctx) throw new Error("useFinlyWorkspace must be used within FinlyProvider");
	return ctx;
}

export function useFinlyTransactions(): TransactionItem[] {
	const ctx = useContext(FinlyTransactionsContext);
	if (!ctx) throw new Error("useFinlyTransactions must be used within FinlyProvider");
	return ctx;
}

export function useFinlyInvoices(): InvoiceItem[] {
	const ctx = useContext(FinlyInvoicesContext);
	if (!ctx) throw new Error("useFinlyInvoices must be used within FinlyProvider");
	return ctx;
}

export function useFinlyClients(): ClientItem[] {
	const ctx = useContext(FinlyClientsContext);
	if (!ctx) throw new Error("useFinlyClients must be used within FinlyProvider");
	return ctx;
}

export function useFinlyAppMeta(): FinlyAppMetaState {
	const ctx = useContext(FinlyAppMetaContext);
	if (!ctx) throw new Error("useFinlyAppMeta must be used within FinlyProvider");
	return ctx;
}

/** Combined facade kept for compatibility; prefer slice hooks to avoid cross-slice re-renders. */
export function useFinly(): FinlyContextValue {
	const actions = useFinlyActions();
	const overlays = useFinlyOverlays();
	const notifications = useFinlyNotifications();
	const workspace = useFinlyWorkspace();
	const meta = useFinlyAppMeta();
	const transactions = useFinlyTransactions();
	const invoices = useFinlyInvoices();
	const clients = useFinlyClients();

	return useMemo<FinlyContextValue>(
		() => ({
			...actions,
			...overlays,
			...notifications,
			...workspace,
			...meta,
			transactions,
			invoices,
			clients,
		}),
		[actions, overlays, notifications, workspace, meta, transactions, invoices, clients],
	);
}
