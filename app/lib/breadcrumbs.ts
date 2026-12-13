export type BreadcrumbOverlay = "quick-entry" | "upgrade-plan" | null;

export type BreadcrumbNodeId =
	| "overview"
	| "empty"
	| "transactions"
	| "invoices"
	| "invoice-builder"
	| "clients"
	| "analytics"
	| "settings"
	| "sync";

export type BreadcrumbSegment =
	| {
			readonly id: string;
			readonly kind: "static";
			readonly label: string;
			readonly to?: string;
	  }
	| {
			readonly id: string;
			readonly kind: "invoice";
			readonly fallbackLabel: string;
			readonly invoiceId: string | null;
	  };

export interface GetBreadcrumbsOptions {
	targetInvoiceId?: string | null;
	overlay?: BreadcrumbOverlay;
}

interface BreadcrumbRouteNode {
	readonly id: BreadcrumbNodeId;
	readonly path: string;
	readonly label: string;
	readonly to?: string;
	readonly parentId?: BreadcrumbNodeId;
	readonly dynamicKind?: "invoice";
}

const ROOT_CRUMB: BreadcrumbSegment = Object.freeze({
	id: "root",
	kind: "static",
	label: "Finly",
	to: "/",
});

const OVERLAY_CRUMBS: Record<Exclude<BreadcrumbOverlay, null>, BreadcrumbSegment> = Object.freeze({
	"quick-entry": Object.freeze({
		id: "overlay:quick-entry",
		kind: "static",
		label: "New Entry",
	}),
	"upgrade-plan": Object.freeze({
		id: "overlay:upgrade-plan",
		kind: "static",
		label: "Upgrade Plan",
	}),
});

/** Declarative route hierarchy (order-independent; matched by exact path, then longest segment prefix). */
const BREADCRUMB_NODES: readonly BreadcrumbRouteNode[] = [
	{ id: "overview", path: "/", label: "Overview", to: "/" },
	{ id: "empty", path: "/empty", label: "Overview", to: "/" },
	{ id: "transactions", path: "/transactions", label: "Transactions", to: "/transactions" },
	{ id: "invoices", path: "/invoices", label: "Invoices", to: "/invoices" },
	{
		id: "invoice-builder",
		path: "/invoices/builder",
		label: "#FNL-2026-084",
		parentId: "invoices",
		dynamicKind: "invoice",
	},
	{ id: "clients", path: "/clients", label: "Clients", to: "/clients", parentId: "invoices" },
	{ id: "analytics", path: "/analytics", label: "Reports", to: "/analytics" },
	{ id: "settings", path: "/settings", label: "Settings", to: "/settings" },
	{ id: "sync", path: "/sync", label: "Sync Status", to: "/sync", parentId: "settings" },
];

const NODE_BY_ID = new Map<BreadcrumbNodeId, BreadcrumbRouteNode>(
	BREADCRUMB_NODES.map((node) => [node.id, node]),
);

const NODE_BY_PATH = new Map<string, BreadcrumbRouteNode>(
	BREADCRUMB_NODES.map((node) => [node.path, node]),
);

const PREFIX_NODES: readonly BreadcrumbRouteNode[] = BREADCRUMB_NODES.filter(
	(node) => node.path !== "/",
).sort((a, b) => b.path.length - a.path.length);

function buildAncestors(node: BreadcrumbRouteNode): readonly BreadcrumbSegment[] {
	const chain: BreadcrumbSegment[] = [];
	const visited = new Set<BreadcrumbNodeId>([node.id]);
	let currentParentId = node.parentId;

	while (currentParentId) {
		if (visited.has(currentParentId)) {
			break;
		}
		visited.add(currentParentId);
		const parent = NODE_BY_ID.get(currentParentId);
		if (!parent) {
			break;
		}
		chain.push(
			Object.freeze({
				id: parent.id,
				kind: "static",
				label: parent.label,
				to: parent.to,
			}),
		);
		currentParentId = parent.parentId;
	}

	chain.push(ROOT_CRUMB);
	return Object.freeze(chain.reverse());
}

const ANCESTORS_BY_ID = new Map<BreadcrumbNodeId, readonly BreadcrumbSegment[]>();
const STATIC_TRAIL_BY_ID = new Map<BreadcrumbNodeId, readonly BreadcrumbSegment[]>();

for (const node of BREADCRUMB_NODES) {
	const ancestors = buildAncestors(node);
	ANCESTORS_BY_ID.set(node.id, ancestors);
	if (!node.dynamicKind) {
		STATIC_TRAIL_BY_ID.set(
			node.id,
			Object.freeze([
				...ancestors,
				Object.freeze({
					id: node.id,
					kind: "static",
					label: node.label,
					to: node.to,
				}),
			]),
		);
	}
}

const FALLBACK_NODE = NODE_BY_ID.get("overview") ?? BREADCRUMB_NODES[0];
const FALLBACK_TRAIL: readonly BreadcrumbSegment[] =
	STATIC_TRAIL_BY_ID.get("overview") ??
	Object.freeze([
		ROOT_CRUMB,
		Object.freeze({ id: "overview", kind: "static", label: "Overview", to: "/" }),
	]);

function normalizePathname(pathname: string): string {
	const trimmed = pathname.trim();
	if (!trimmed) return "/";
	const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
	const collapsed = withLeading.replace(/\/{2,}/g, "/");
	return collapsed.length > 1 && collapsed.endsWith("/") ? collapsed.slice(0, -1) : collapsed;
}

function findRouteNode(normalizedPath: string): BreadcrumbRouteNode {
	const exact = NODE_BY_PATH.get(normalizedPath);
	if (exact) return exact;

	for (const node of PREFIX_NODES) {
		if (normalizedPath.startsWith(`${node.path}/`)) {
			return node;
		}
	}

	return FALLBACK_NODE;
}

/**
 * Resolves the active navigation breadcrumb trail for a route pathname and optional overlay.
 */
export function getBreadcrumbs(
	pathname: string,
	options: GetBreadcrumbsOptions = {},
): readonly BreadcrumbSegment[] {
	const normalized = normalizePathname(pathname);
	const node = findRouteNode(normalized);
	const overlayCrumb = options.overlay ? OVERLAY_CRUMBS[options.overlay] : null;

	if (node.dynamicKind === "invoice") {
		const ancestors = ANCESTORS_BY_ID.get(node.id) ?? [ROOT_CRUMB];
		const dynamicCrumb: BreadcrumbSegment = {
			id: node.id,
			kind: "invoice",
			fallbackLabel: node.label,
			invoiceId: options.targetInvoiceId ?? null,
		};
		return overlayCrumb ? [...ancestors, dynamicCrumb, overlayCrumb] : [...ancestors, dynamicCrumb];
	}

	const staticTrail = STATIC_TRAIL_BY_ID.get(node.id) ?? FALLBACK_TRAIL;
	return overlayCrumb ? [...staticTrail, overlayCrumb] : staticTrail;
}
