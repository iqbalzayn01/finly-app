import { useSyncExternalStore } from "react";

interface MediaQueryEntry {
	mql: MediaQueryList;
	notify: () => void;
	listeners: Set<() => void>;
}

const mediaQueryStore = new Map<string, MediaQueryEntry>();

function subscribeMediaQuery(query: string, listener: () => void): () => void {
	if (typeof window === "undefined") return () => {};

	let entry = mediaQueryStore.get(query);
	if (!entry) {
		const mql = window.matchMedia(query);
		const listeners = new Set<() => void>();
		const notify = () => {
			for (const cb of listeners) {
				cb();
			}
		};
		mql.addEventListener("change", notify);
		entry = { mql, notify, listeners };
		mediaQueryStore.set(query, entry);
	}

	entry.listeners.add(listener);

	return () => {
		const current = mediaQueryStore.get(query);
		if (!current) return;
		current.listeners.delete(listener);
		if (current.listeners.size === 0) {
			current.mql.removeEventListener("change", current.notify);
			mediaQueryStore.delete(query);
		}
	};
}

const getServerSnapshot = () => false;

export function useMediaQuery(query: string): boolean {
	return useSyncExternalStore(
		(onStoreChange) => subscribeMediaQuery(query, onStoreChange),
		() => (typeof window === "undefined" ? false : window.matchMedia(query).matches),
		getServerSnapshot,
	);
}

export function useIsMobile(): boolean {
	return useMediaQuery("(max-width: 639px)");
}
