import type { ToastManagerAddOptions } from "@base-ui/react/toast";
import { lazy, type ReactNode, Suspense, useEffect, useState } from "react";

export type ToastAddOptions = ToastManagerAddOptions<Record<string, unknown>>;

interface LiveToastManager {
	add: (options: ToastAddOptions) => unknown;
}

const pendingToasts: ToastAddOptions[] = [];
let liveManager: LiveToastManager | null = null;
const activationListeners = new Set<() => void>();

export function attachLiveToastManager(manager: LiveToastManager): () => void {
	liveManager = manager;
	if (pendingToasts.length > 0) {
		const queued = pendingToasts.splice(0, pendingToasts.length);
		for (const item of queued) {
			manager.add(item);
		}
	}
	return () => {
		if (liveManager === manager) {
			liveManager = null;
		}
	};
}

export const toast = {
	add(options: ToastAddOptions) {
		if (liveManager) {
			return liveManager.add(options);
		}
		pendingToasts.push(options);
		for (const notify of activationListeners) {
			notify();
		}
		return undefined;
	},
};

const LazyBaseUiToasterHost = lazy(() =>
	import("~/components/ui/toast-viewport").then((mod) => ({
		default: mod.BaseUiToasterHost,
	})),
);

export function Toaster({ children }: { children?: ReactNode }) {
	const [activated, setActivated] = useState(false);

	useEffect(() => {
		if (pendingToasts.length > 0) {
			setActivated(true);
		}
		const onToast = () => setActivated(true);
		activationListeners.add(onToast);
		return () => {
			activationListeners.delete(onToast);
		};
	}, []);

	return (
		<>
			{children}
			{activated ? (
				<Suspense fallback={null}>
					<LazyBaseUiToasterHost />
				</Suspense>
			) : null}
		</>
	);
}
