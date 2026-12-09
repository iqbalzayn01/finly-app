export type CurrencyCode = "USD" | "IDR" | "EUR" | "GBP";
export type WorkspaceRole = "Personal" | "Freelancer" | "Studio / UMKM";
export type ThemePreference = "light" | "dark" | "system";

export interface Workspace {
	id: string;
	name: string;
	initials: string;
	role: WorkspaceRole;
	planBadge: string;
	subtitle: string;
	currency: CurrencyCode;
	taxRateLabel: string;
	invoicePrefix: string;
	ownerEmail: string;
}

export type TransactionType = "income" | "expense";
export type PaymentMethod = "Bank Transfer" | "Card" | "E-Wallet";

export interface TransactionItem {
	id: string;
	createdAt: string;
	title: string;
	category: string;
	date: string;
	shortDate: string;
	timestamp: string;
	type: TransactionType;
	method: PaymentMethod;
	amount: number;
	account: string;
	invoiceId?: string;
	vatReserve?: string;
	receiptName?: string;
	receiptMeta?: string;
	note?: string;
	recurring?: string;
}

export type InvoiceStatus = "paid" | "pending" | "overdue" | "draft";

export interface InvoiceLineItem {
	id: string;
	description: string;
	qty: number;
	rate: number;
}

export interface InvoiceItem {
	id: string;
	number: string;
	clientName: string;
	clientEmail: string;
	issuedDate: string;
	dueDate: string;
	timelineLabel: string;
	status: InvoiceStatus;
	vatEnabled: boolean;
	discountEnabled: boolean;
	autoRemind: boolean;
	paymentNotes: string;
	terms: string;
	lineItems: InvoiceLineItem[];
}

export interface ClientItem {
	id: string;
	name: string;
	initials: string;
	email: string;
	city: string;
	tagLabel: string;
	ltv: number;
	avgSettlement: string;
	onTimeRate: string;
	taxProfile: string;
	paymentTerms: string;
	autoReminders: string;
	badgeLabel: string;
	icon3d?: string;
	recentInvoices: {
		number: string;
		dateLabel: string;
		status: InvoiceStatus;
		amount: number;
	}[];
}

export interface NotificationItem {
	id: string;
	title: string;
	description: string;
	meta: string;
	category: "Invoices" | "Cashflow";
	unread: boolean;
	kind: "alert" | "inflow" | "check";
}

export interface CashflowBarPoint {
	label: string;
	income: number;
	expense: number;
	fullLabel: string;
}

export interface BankFeedItem {
	id: string;
	name: string;
	accountMask: string;
	status: "paused" | "healthy" | "vault";
	badgeLabel: string;
	description: string;
	actionLabel: string;
	lastSynced: string;
}

export const CURRENCY_OPTIONS: {
	code: CurrencyCode;
	label: string;
	symbol: string;
	rateFromUsd: number;
}[] = [
	{ code: "USD", label: "USD $", symbol: "$", rateFromUsd: 1 },
	{ code: "IDR", label: "IDR Rp", symbol: "Rp", rateFromUsd: 15840 },
	{ code: "EUR", label: "EUR €", symbol: "€", rateFromUsd: 0.92 },
	{ code: "GBP", label: "GBP £", symbol: "£", rateFromUsd: 0.79 },
];

export const INITIAL_WORKSPACES: Workspace[] = [
	{
		id: "ws-northstar",
		name: "Northstar Studio",
		initials: "NS",
		role: "Studio / UMKM",
		planBadge: "Business · Starter Plan",
		subtitle: "Northstar Studio · Business",
		currency: "USD",
		taxRateLabel: "11% VAT · Prefix #FNL-2026-",
		invoicePrefix: "#FNL-2026-",
		ownerEmail: "nadia.putri@studio.id",
	},
	{
		id: "ws-freelance",
		name: "Nadia Freelance",
		initials: "NF",
		role: "Freelancer",
		planBadge: "Freelancer · USD & IDR",
		subtitle: "Nadia Freelance · USD & IDR",
		currency: "USD",
		taxRateLabel: "0% Export VAT · Prefix #NF-2026-",
		invoicePrefix: "#NF-2026-",
		ownerEmail: "nadia.putri@studio.id",
	},
	{
		id: "ws-personal",
		name: "Personal Vault",
		initials: "PV",
		role: "Personal",
		planBadge: "Personal · Everyday Spend",
		subtitle: "Personal Vault · Everyday",
		currency: "USD",
		taxRateLabel: "0% · Personal Budget",
		invoicePrefix: "#PV-2026-",
		ownerEmail: "nadia.putri@studio.id",
	},
];

export const INITIAL_TRANSACTIONS: TransactionItem[] = [
	{
		id: "tx-1",
		createdAt: "2026-11-24T09:14:00.000Z",
		title: "Northstar Studio — Q4 Product Retainer",
		category: "Client Retainer",
		date: "Nov 24, 2026",
		shortDate: "Nov 24",
		timestamp: "Bank Transfer · Nov 24, 2026 · 09:14 WIB",
		type: "income",
		method: "Bank Transfer",
		amount: 4800,
		account: "Wise USD (···· 9104)",
		invoiceId: "#FNL-2026-084",
		vatReserve: "$528.00 auto-allocated",
		receiptName: "retainer_q4_receipt.pdf",
		receiptMeta: "248 KB · OCR Verified",
		note: "Quarterly design systems retainer — Milestone 1 settled via Wise international wire. Receipt archived for Q4 tax filing.",
		recurring: "Monthly",
	},
	{
		id: "tx-2",
		createdAt: "2026-11-22T14:20:00.000Z",
		title: "Karya Coworking — Dedicated Desk Lease",
		category: "Studio & Operations",
		date: "Nov 22, 2026",
		shortDate: "Nov 22",
		timestamp: "Card · Nov 22, 2026 · 14:20 WIB",
		type: "expense",
		method: "Card",
		amount: 1240,
		account: "BCA Checking (···· 4821)",
		vatReserve: "$136.40 deductible",
		receiptName: "karya_coworking_nov2026.pdf",
		receiptMeta: "184 KB · OCR Verified",
		note: "Dedicated 4-seat studio bay and client presentation room allowance for November.",
		recurring: "Monthly",
	},
	{
		id: "tx-3",
		createdAt: "2026-11-19T11:05:00.000Z",
		title: "Lumen Architecture — Design System Audit",
		category: "Invoice #FNL-2026-082",
		date: "Nov 19, 2026",
		shortDate: "Nov 19",
		timestamp: "Bank Transfer · Nov 19, 2026 · 11:05 WIB",
		type: "income",
		method: "Bank Transfer",
		amount: 3600,
		account: "Wise USD (···· 9104)",
		invoiceId: "#FNL-2026-082",
		vatReserve: "$396.00 auto-allocated",
		receiptName: "lumen_audit_wire.pdf",
		receiptMeta: "312 KB · OCR Verified",
		note: "Design system token audit, Figma component cleanup, and developer handoff spec.",
	},
	{
		id: "tx-4",
		createdAt: "2026-11-17T04:12:00.000Z",
		title: "Cloudflare Workers & Database Hosting",
		category: "Software & Cloud",
		date: "Nov 17, 2026",
		shortDate: "Nov 17",
		timestamp: "Card · Nov 17, 2026 · 04:12 WIB",
		type: "expense",
		method: "Card",
		amount: 420,
		account: "Wise USD (···· 9104)",
		vatReserve: "$46.20 deductible",
		receiptName: "cloudflare_nov_2026.pdf",
		receiptMeta: "96 KB · OCR Verified",
		note: "Production edge workers, R2 asset storage, and managed database replicas.",
		recurring: "Monthly",
	},
	{
		id: "tx-5",
		createdAt: "2026-11-14T16:40:00.000Z",
		title: "Kopi Senja Roastery — Brand & Packaging",
		category: "Invoice #FNL-2026-079",
		date: "Nov 14, 2026",
		shortDate: "Nov 14",
		timestamp: "Bank Transfer · Nov 14, 2026 · 16:40 WIB",
		type: "income",
		method: "Bank Transfer",
		amount: 2950,
		account: "BCA Checking (···· 4821)",
		invoiceId: "#FNL-2026-079",
		vatReserve: "$324.50 auto-allocated",
		receiptName: "kopisenja_settlement.pdf",
		receiptMeta: "210 KB · OCR Verified",
		note: "Packaging architecture and seasonal roast visual identity milestone.",
	},
	{
		id: "tx-6",
		createdAt: "2026-11-11T18:22:00.000Z",
		title: "Raka Pratama — Motion Prototype Support",
		category: "Contractors & Legal",
		date: "Nov 11, 2026",
		shortDate: "Nov 11",
		timestamp: "E-Wallet · Nov 11, 2026 · 18:22 WIB",
		type: "expense",
		method: "E-Wallet",
		amount: 685,
		account: "BCA Checking (···· 4821)",
		vatReserve: "$75.35 deductible",
		receiptName: "raka_motion_inv04.pdf",
		receiptMeta: "142 KB · OCR Verified",
		note: "Spring physics interaction prototypes for client pitch deck.",
	},
	{
		id: "tx-7",
		createdAt: "2026-11-08T10:02:00.000Z",
		title: "Solstice Wellness — Mobile UX Sprint",
		category: "Client Milestone",
		date: "Nov 08, 2026",
		shortDate: "Nov 08",
		timestamp: "Bank Transfer · Nov 08, 2026 · 10:02 WIB",
		type: "income",
		method: "Bank Transfer",
		amount: 3470,
		account: "Wise USD (···· 9104)",
		invoiceId: "#FNL-2026-078",
		vatReserve: "$381.70 auto-allocated",
		receiptName: "solstice_wire_nov08.pdf",
		receiptMeta: "225 KB · OCR Verified",
		note: "Two-week iOS and Android booking flow redesign sprint.",
	},
	{
		id: "tx-8",
		createdAt: "2026-11-06T08:15:00.000Z",
		title: "Figma Organization & Dev Mode Seats",
		category: "Software & Cloud",
		date: "Nov 06, 2026",
		shortDate: "Nov 06",
		timestamp: "Card · Nov 06, 2026 · 08:15 WIB",
		type: "expense",
		method: "Card",
		amount: 620,
		account: "Wise USD (···· 9104)",
		vatReserve: "$68.20 deductible",
		receiptName: "figma_org_nov.pdf",
		receiptMeta: "118 KB · OCR Verified",
		note: "Design team seats and Dev Mode collaboration licensing.",
		recurring: "Monthly",
	},
	{
		id: "tx-9",
		createdAt: "2026-11-05T13:50:00.000Z",
		title: "Studio Ops & Equipment Maintenance",
		category: "Studio & Operations",
		date: "Nov 05, 2026",
		shortDate: "Nov 05",
		timestamp: "Card · Nov 05, 2026 · 13:50 WIB",
		type: "expense",
		method: "Card",
		amount: 1456,
		account: "BCA Checking (···· 4821)",
		vatReserve: "$160.16 deductible",
		receiptName: "studio_display_care.pdf",
		receiptMeta: "194 KB · OCR Verified",
		note: "Color calibration hardware and studio workstation lighting.",
	},
	{
		id: "tx-10",
		createdAt: "2026-11-04T15:10:00.000Z",
		title: "Legal Counsel — MSA & IP Assignment",
		category: "Contractors & Legal",
		date: "Nov 04, 2026",
		shortDate: "Nov 04",
		timestamp: "Bank Transfer · Nov 04, 2026 · 15:10 WIB",
		type: "expense",
		method: "Bank Transfer",
		amount: 535,
		account: "BCA Checking (···· 4821)",
		vatReserve: "$58.85 deductible",
		receiptName: "legal_msa_nov.pdf",
		receiptMeta: "160 KB · OCR Verified",
		note: "Standard international contractor and client MSA template update.",
	},
	{
		id: "tx-11",
		createdAt: "2026-11-03T07:30:00.000Z",
		title: "Vercel Pro & Linear Team Suite",
		category: "Software & Cloud",
		date: "Nov 03, 2026",
		shortDate: "Nov 03",
		timestamp: "Card · Nov 03, 2026 · 07:30 WIB",
		type: "expense",
		method: "Card",
		amount: 629,
		account: "Wise USD (···· 9104)",
		vatReserve: "$69.19 deductible",
		receiptName: "saas_bundle_nov.pdf",
		receiptMeta: "88 KB · OCR Verified",
		note: "Frontend previews, issue tracking, and documentation hosting.",
		recurring: "Monthly",
	},
	{
		id: "tx-12",
		createdAt: "2026-11-02T19:45:00.000Z",
		title: "Jakarta — Singapore Client Workshop",
		category: "Travel & Client Meals",
		date: "Nov 02, 2026",
		shortDate: "Nov 02",
		timestamp: "Card · Nov 02, 2026 · 19:45 WIB",
		type: "expense",
		method: "Card",
		amount: 835,
		account: "Wise USD (···· 9104)",
		vatReserve: "$91.85 deductible",
		receiptName: "sg_client_workshop.pdf",
		receiptMeta: "276 KB · OCR Verified",
		note: "Flight and client dinner during Northstar Q4 roadmap alignment.",
	},
];

export const INITIAL_INVOICES: InvoiceItem[] = [
	{
		id: "inv-084",
		number: "#FNL-2026-084",
		clientName: "Meridian Labs Inc.",
		clientEmail: "alex.rivera@meridian.co",
		issuedDate: "Nov 24, 2026",
		dueDate: "Dec 08, 2026",
		timelineLabel: "Due Dec 08, 2026 · alex.rivera@meridian.co",
		status: "pending",
		vatEnabled: false,
		discountEnabled: false,
		autoRemind: true,
		paymentNotes: "Wire transfer preferred · Bank BCA / Wise USD",
		terms: "Net 14 Terms",
		lineItems: [
			{ id: "li-1", description: "UI Design System", qty: 1, rate: 2400 },
			{ id: "li-2", description: "Mobile Prototype & Handoff", qty: 1, rate: 800 },
		],
	},
	{
		id: "inv-083",
		number: "#FNL-2026-083",
		clientName: "Serein Botanicals",
		clientEmail: "hana@serein.co",
		issuedDate: "Nov 05, 2026",
		dueDate: "Nov 25, 2026",
		timelineLabel: "Overdue 4 days · hana@serein.co",
		status: "overdue",
		vatEnabled: false,
		discountEnabled: false,
		autoRemind: true,
		paymentNotes: "Bank BCA Virtual Account or Wise transfer",
		terms: "Net 14 Terms",
		lineItems: [{ id: "li-3", description: "Storefront UX & Checkout Flow", qty: 1, rate: 2450 }],
	},
	{
		id: "inv-082",
		number: "#FNL-2026-082",
		clientName: "Lumen Architecture",
		clientEmail: "ops@lumenarch.co",
		issuedDate: "Nov 05, 2026",
		dueDate: "Nov 19, 2026",
		timelineLabel: "Paid Nov 19, 2026 · ops@lumenarch.co",
		status: "paid",
		vatEnabled: false,
		discountEnabled: false,
		autoRemind: false,
		paymentNotes: "Settled via Wise international wire",
		terms: "Net 14 Terms",
		lineItems: [{ id: "li-4", description: "Design System Audit & Tokens", qty: 1, rate: 3600 }],
	},
	{
		id: "inv-081",
		number: "#FNL-2026-081",
		clientName: "Northstar Studio",
		clientEmail: "finance@northstar.co",
		issuedDate: "Nov 01, 2026",
		dueDate: "Dec 12, 2026",
		timelineLabel: "Paid Nov 12, 2026 · finance@northstar.co",
		status: "paid",
		vatEnabled: false,
		discountEnabled: false,
		autoRemind: false,
		paymentNotes: "Monthly retainer auto-settled",
		terms: "Net 14 Terms",
		lineItems: [{ id: "li-5", description: "Product Design Retainer — Nov", qty: 1, rate: 3000 }],
	},
	{
		id: "inv-085",
		number: "#FNL-2026-085",
		clientName: "Kopi Senja Roastery",
		clientEmail: "billing@kopisenja.id",
		issuedDate: "Nov 28, 2026",
		dueDate: "Dec 14, 2026",
		timelineLabel: "Draft · Saved 14m ago",
		status: "draft",
		vatEnabled: true,
		discountEnabled: false,
		autoRemind: true,
		paymentNotes: "QRIS Business or Bank BCA · 11% VAT included",
		terms: "Net 14 Terms",
		lineItems: [{ id: "li-6", description: "Seasonal Roast Packaging Suite", qty: 1, rate: 1850 }],
	},
];

export const INITIAL_CLIENTS: ClientItem[] = [
	{
		id: "cl-meridian",
		name: "Meridian Labs Inc.",
		initials: "ML",
		email: "alex.rivera@meridian.co",
		city: "San Francisco",
		tagLabel: "4 Invoices",
		ltv: 24800,
		avgSettlement: "4.2 days",
		onTimeRate: "98% on-time",
		taxProfile: "0% Export VAT (US Entity)",
		paymentTerms: "Net 14 · Wise USD Wire",
		autoReminders: "3 days before due date",
		badgeLabel: "Active Retainer",
		recentInvoices: [
			{ number: "#FNL-2026-084", dateLabel: "Due Dec 04, 2026", status: "pending", amount: 3200 },
			{ number: "#FNL-2026-076", dateLabel: "Paid Nov 02, 2026", status: "paid", amount: 4800 },
			{ number: "#FNL-2026-069", dateLabel: "Paid Oct 04, 2026", status: "paid", amount: 4800 },
		],
	},
	{
		id: "cl-northstar",
		name: "Northstar Studio",
		initials: "NS",
		email: "finance@northstar.co",
		city: "Singapore",
		tagLabel: "Retainer",
		ltv: 14400,
		avgSettlement: "2.1 days",
		onTimeRate: "100% on-time",
		taxProfile: "0% Export VAT (SG Entity)",
		paymentTerms: "Net 7 · Wise USD Wire",
		autoReminders: "2 days before due date",
		badgeLabel: "Active Retainer",
		recentInvoices: [
			{ number: "#FNL-2026-081", dateLabel: "Paid Nov 12, 2026", status: "paid", amount: 3000 },
			{ number: "#FNL-2026-072", dateLabel: "Paid Oct 12, 2026", status: "paid", amount: 4800 },
		],
	},
	{
		id: "cl-serein",
		name: "Serein Botanicals",
		initials: "SB",
		email: "hana@serein.co",
		city: "Jakarta",
		tagLabel: "3 Invoices",
		ltv: 9850,
		avgSettlement: "6.4 days",
		onTimeRate: "92% on-time",
		taxProfile: "11% Domestic VAT (ID)",
		paymentTerms: "Net 14 · Bank BCA",
		autoReminders: "3 days before due date",
		badgeLabel: "3 Invoices",
		recentInvoices: [
			{ number: "#FNL-2026-083", dateLabel: "Overdue 4 days", status: "overdue", amount: 2450 },
			{ number: "#FNL-2026-074", dateLabel: "Paid Oct 18, 2026", status: "paid", amount: 3700 },
		],
	},
	{
		id: "cl-lumen",
		name: "Lumen Architecture",
		initials: "LA",
		email: "ops@lumenarch.co",
		city: "Melbourne",
		tagLabel: "2 Invoices",
		ltv: 7200,
		avgSettlement: "3.5 days",
		onTimeRate: "100% on-time",
		taxProfile: "0% Export VAT (AU Entity)",
		paymentTerms: "Net 14 · Wise AUD/USD",
		autoReminders: "3 days before due date",
		badgeLabel: "Active Client",
		recentInvoices: [
			{ number: "#FNL-2026-082", dateLabel: "Paid Nov 19, 2026", status: "paid", amount: 3600 },
			{ number: "#FNL-2026-065", dateLabel: "Paid Sep 28, 2026", status: "paid", amount: 3600 },
		],
	},
	{
		id: "cl-kopi",
		name: "Kopi Senja Roastery",
		initials: "KS",
		email: "billing@kopisenja.id",
		city: "Bandung",
		tagLabel: "3 Invoices",
		ltv: 5900,
		avgSettlement: "3.0 days",
		onTimeRate: "100% on-time",
		taxProfile: "11% Domestic VAT (UMKM)",
		paymentTerms: "Net 7 · Bank BCA",
		autoReminders: "2 days before due date",
		badgeLabel: "UMKM Partner",
		icon3d: "umkm-storefront",
		recentInvoices: [
			{
				number: "#FNL-2026-085",
				dateLabel: "Draft · Saved 14m ago",
				status: "draft",
				amount: 1850,
			},
			{ number: "#FNL-2026-079", dateLabel: "Paid Nov 14, 2026", status: "paid", amount: 2950 },
		],
	},
	{
		id: "cl-solstice",
		name: "Solstice Wellness",
		initials: "SW",
		email: "ops@solstice.co",
		city: "Sydney",
		tagLabel: "Retainer",
		ltv: 6800,
		avgSettlement: "2.8 days",
		onTimeRate: "100% on-time",
		taxProfile: "0% Export VAT (AU Entity)",
		paymentTerms: "Net 14 · Wise USD Wire",
		autoReminders: "3 days before due date",
		badgeLabel: "Sprint Retainer",
		icon3d: "remote-laptop",
		recentInvoices: [
			{ number: "#FNL-2026-078", dateLabel: "Paid Nov 08, 2026", status: "paid", amount: 3470 },
			{ number: "#FNL-2026-064", dateLabel: "Paid Sep 22, 2026", status: "paid", amount: 3330 },
		],
	},
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
	{
		id: "notif-1",
		title: "#FNL-2026-083 · Serein Overdue",
		description: "$2,450.00 past due 4d · Reminder queued",
		meta: "12m ago · Invoices",
		category: "Invoices",
		unread: true,
		kind: "alert",
	},
	{
		id: "notif-2",
		title: "+$4,800.00 settled · Northstar Studio",
		description: "Q4 Retainer cleared · 11% VAT reserved",
		meta: "2h ago · Cashflow",
		category: "Cashflow",
		unread: true,
		kind: "inflow",
	},
	{
		id: "notif-3",
		title: "Q4 VAT Vault reached $1,630.20",
		description: "Tax readiness steady at 76/100 for Nov filing",
		meta: "Yesterday · Tax Vault",
		category: "Cashflow",
		unread: false,
		kind: "check",
	},
	{
		id: "notif-4",
		title: "#FNL-2026-084 · Meridian Labs viewed",
		description: "Client opened finly.app/pay/FNL-2026-084",
		meta: "2d ago · Invoices",
		category: "Invoices",
		unread: false,
		kind: "check",
	},
];

export type CashflowTimeframe = "1W" | "1M" | "3M" | "6M" | "1Y";

export const DASHBOARD_CASHFLOW_12M: CashflowBarPoint[] = [
	{ label: "Jan", fullLabel: "Jan 2026", income: 7800, expense: 9800 },
	{ label: "Feb", fullLabel: "Feb 2026", income: 6700, expense: 8100 },
	{ label: "Mar", fullLabel: "Mar 2026", income: 11300, expense: 6000 },
	{ label: "Apr", fullLabel: "Apr 2026", income: 7400, expense: 9100 },
	{ label: "May", fullLabel: "May 2026", income: 4600, expense: 7000 },
	{ label: "Jun", fullLabel: "Jun 2026", income: 3900, expense: 5600 },
	{ label: "Jul", fullLabel: "Jul 2026", income: 4950, expense: 8400 },
	{ label: "Aug", fullLabel: "Aug 2026", income: 4250, expense: 10500 },
	{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
	{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
	{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
	{ label: "Dec", fullLabel: "Dec 2026", income: 12000, expense: 8100 },
];

export const CAPSULE_SERIES: Record<
	CashflowTimeframe,
	{ subtitle: string; defaultLabel: string; data: CashflowBarPoint[] }
> = {
	"1W": {
		subtitle: "7-day cashflow · Peak Fri",
		defaultLabel: "Fri",
		data: [
			{ label: "Mon", fullLabel: "Mon, Nov 23", income: 1800, expense: 620 },
			{ label: "Tue", fullLabel: "Tue, Nov 24", income: 4800, expense: 1240 },
			{ label: "Wed", fullLabel: "Wed, Nov 25", income: 1100, expense: 410 },
			{ label: "Thu", fullLabel: "Thu, Nov 26", income: 2400, expense: 890 },
			{ label: "Fri", fullLabel: "Fri, Nov 27", income: 5200, expense: 960 },
			{ label: "Sat", fullLabel: "Sat, Nov 28", income: 900, expense: 320 },
			{ label: "Sun", fullLabel: "Sun, Nov 29", income: 1420, expense: 280 },
		],
	},
	"1M": {
		subtitle: "30-day cashflow · Peak Wk 3",
		defaultLabel: "Wk 3",
		data: [
			{ label: "Wk 1", fullLabel: "Nov Week 1", income: 6400, expense: 2900 },
			{ label: "Wk 2", fullLabel: "Nov Week 2", income: 8200, expense: 3600 },
			{ label: "Wk 3", fullLabel: "Nov Week 3", income: 12400, expense: 4100 },
			{ label: "Wk 4", fullLabel: "Nov Week 4", income: 9500, expense: 2800 },
		],
	},
	"3M": {
		subtitle: "Quarter cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: [
			{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
			{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
			{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
		],
	},
	"6M": {
		subtitle: "6-month cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: [
			{ label: "Jul", fullLabel: "Jul 2026", income: 4950, expense: 8400 },
			{ label: "Aug", fullLabel: "Aug 2026", income: 4250, expense: 10500 },
			{ label: "Sep", fullLabel: "Sep 2026", income: 10200, expense: 7750 },
			{ label: "Oct", fullLabel: "Oct 2026", income: 14820, expense: 6420 },
			{ label: "Nov", fullLabel: "Nov 2026", income: 9500, expense: 6300 },
			{ label: "Dec", fullLabel: "Dec 2026", income: 12000, expense: 8100 },
		],
	},
	"1Y": {
		subtitle: "12-month cashflow · Peak Oct 2026",
		defaultLabel: "Oct",
		data: DASHBOARD_CASHFLOW_12M,
	},
};

export const REPORTS_CASHFLOW_12M: CashflowBarPoint[] = [
	{ label: "Jan", fullLabel: "Jan 2026", income: 18900, expense: 26400 },
	{ label: "Feb", fullLabel: "Feb 2026", income: 16100, expense: 21200 },
	{ label: "Mar", fullLabel: "Mar 2026", income: 27500, expense: 15500 },
	{ label: "Apr", fullLabel: "Apr 2026", income: 20100, expense: 24700 },
	{ label: "May", fullLabel: "May 2026", income: 33800, expense: 32600 },
	{ label: "Jun", fullLabel: "Jun 2026", income: 21200, expense: 14300 },
	{ label: "Jul", fullLabel: "Jul 2026", income: 24100, expense: 22400 },
	{ label: "Aug", fullLabel: "Aug 2026", income: 19500, expense: 30400 },
	{ label: "Sep", fullLabel: "Sep 2026", income: 26400, expense: 17800 },
	{ label: "Oct", fullLabel: "Oct 2026", income: 18350, expense: 27500 },
	{ label: "Nov", fullLabel: "Nov 2026", income: 22900, expense: 13800 },
	{ label: "Dec", fullLabel: "Dec 2026", income: 29200, expense: 18900 },
];

export const EXPENSE_BREAKDOWN_ITEMS = [
	{
		label: "Studio & Operations",
		amount: 2696,
		percent: 42,
		filledTicks: 5,
		tone: "sage-solid" as const,
	},
	{
		label: "Software & Cloud",
		amount: 1669,
		percent: 26,
		filledTicks: 3,
		tone: "sage-soft" as const,
	},
	{
		label: "Contractors & Legal",
		amount: 1220,
		percent: 19,
		filledTicks: 2,
		tone: "slate-solid" as const,
	},
	{
		label: "Travel & Client Meals",
		amount: 835,
		percent: 13,
		filledTicks: 2,
		tone: "slate-soft" as const,
	},
];

export const REPORT_ALLOCATION_ITEMS = [
	{ label: "Housing / Ops", percent: 42, tone: "var(--chart-category-1)" },
	{ label: "Software & Tools", percent: 26, tone: "var(--chart-category-2)" },
	{ label: "Tax Reserve", percent: 19, tone: "var(--chart-category-3)" },
	{ label: "Contractors", percent: 13, tone: "var(--chart-category-4)" },
];

export const FORECAST_RUNWAY_POINTS = [
	{ month: "Dec", income: 14800, expense: 8200 },
	{ month: "Jan", income: 15900, expense: 8400 },
	{ month: "Feb", income: 17100, expense: 8100 },
	{ month: "Mar", income: 18400, expense: 8600 },
	{ month: "Apr", income: 20200, expense: 8900 },
	{ month: "May", income: 21400, expense: 9100 },
];

export const INITIAL_BANK_FEEDS: BankFeedItem[] = [
	{
		id: "feed-bca",
		name: "BCA Checking",
		accountMask: "···· 4821",
		status: "paused",
		badgeLabel: "Reconnect",
		description: "Account ···· 4821 · Sign in again to resume syncing.",
		actionLabel: "Reconnect Bank →",
		lastSynced: "Expired 2h ago",
	},
	{
		id: "feed-wise",
		name: "Wise USD Account",
		accountMask: "···· 9104",
		status: "healthy",
		badgeLabel: "• Healthy",
		description: "Account ···· 9104 · Syncing Meridian Labs & international wires every 15 mins.",
		actionLabel: "Last synced 2m ago",
		lastSynced: "2m ago",
	},
	{
		id: "feed-vault",
		name: "Local Ledger Vault",
		accountMask: "Encrypted",
		status: "vault",
		badgeLabel: "• Protected",
		description: "32 November entries and receipts are saved offline.",
		actionLabel: "Export Offline Backup →",
		lastSynced: "Nov 29, 09:42",
	},
];

const CURRENCY_BY_CODE: Record<
	CurrencyCode,
	{ code: CurrencyCode; label: string; symbol: string; rateFromUsd: number }
> = {
	USD: CURRENCY_OPTIONS[0],
	IDR: CURRENCY_OPTIONS[1],
	EUR: CURRENCY_OPTIONS[2],
	GBP: CURRENCY_OPTIONS[3],
};

const NUMBER_FORMATTERS = new Map<number, Intl.NumberFormat>();

function getMoneyFormatter(decimals: number): Intl.NumberFormat {
	let fmt = NUMBER_FORMATTERS.get(decimals);
	if (!fmt) {
		fmt = new Intl.NumberFormat("en-US", {
			minimumFractionDigits: decimals,
			maximumFractionDigits: decimals,
		});
		NUMBER_FORMATTERS.set(decimals, fmt);
	}
	return fmt;
}

export function formatMoney(
	amountUsd: number,
	currency: CurrencyCode = "USD",
	options: { signed?: boolean; compact?: boolean; decimals?: number } = {},
): string {
	const cfg = CURRENCY_BY_CODE[currency] ?? CURRENCY_OPTIONS[0];
	const converted = amountUsd * cfg.rateFromUsd;
	const absVal = Math.abs(converted);
	const decimals = options.decimals ?? (currency === "IDR" ? 0 : options.compact ? 0 : 2);

	let formatted: string;
	if (options.compact && absVal >= 1000) {
		const k = absVal / 1000;
		formatted = `${cfg.symbol}${k.toFixed(1).replace(/\.0$/, "")}k`;
	} else {
		const numStr = getMoneyFormatter(decimals).format(absVal);
		formatted = currency === "IDR" ? `Rp ${numStr}` : `${cfg.symbol}${numStr}`;
	}

	if (options.signed) {
		return amountUsd >= 0 ? `+${formatted}` : `-${formatted}`;
	}
	return amountUsd < 0 ? `-${formatted}` : formatted;
}
