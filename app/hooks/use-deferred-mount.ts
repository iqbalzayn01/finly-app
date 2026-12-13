import { startTransition, useEffect, useRef, useState } from "react";

interface DeferredMountOptions {
	rootMargin?: string;
	idleTimeoutMs?: number;
}

export function useDeferredMount(options?: DeferredMountOptions) {
	const ref = useRef<HTMLDivElement>(null);
	const [shouldMount, setShouldMount] = useState(false);
	const rootMargin = options?.rootMargin ?? "160px";
	const idleTimeoutMs = options?.idleTimeoutMs ?? 450;

	useEffect(() => {
		if (shouldMount) return;

		let cancelled = false;
		let idleId: number | undefined;
		let rafId: number | undefined;
		let timerId: number | undefined;
		let observer: IntersectionObserver | undefined;

		const triggerMount = () => {
			if (cancelled) return;
			startTransition(() => {
				setShouldMount(true);
			});
		};

		const scheduleMount = () => {
			if (cancelled || idleId !== undefined || rafId !== undefined || timerId !== undefined) {
				return;
			}
			const win = window as Window & {
				requestIdleCallback?: (callback: () => void, opts?: { timeout: number }) => number;
				cancelIdleCallback?: (handle: number) => void;
			};
			if (typeof win.requestIdleCallback === "function") {
				idleId = win.requestIdleCallback(triggerMount, { timeout: idleTimeoutMs });
			} else {
				rafId = window.requestAnimationFrame(() => {
					timerId = window.setTimeout(triggerMount, 40);
				});
			}
		};

		const node = ref.current;
		if (!node || typeof IntersectionObserver !== "function") {
			scheduleMount();
		} else {
			observer = new IntersectionObserver(
				(entries) => {
					for (const entry of entries) {
						if (entry.isIntersecting) {
							observer?.disconnect();
							scheduleMount();
							break;
						}
					}
				},
				{ rootMargin },
			);
			observer.observe(node);
		}

		return () => {
			cancelled = true;
			observer?.disconnect();
			const win = window as Window & {
				cancelIdleCallback?: (handle: number) => void;
			};
			if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
				win.cancelIdleCallback(idleId);
			}
			if (rafId !== undefined) {
				window.cancelAnimationFrame(rafId);
			}
			if (timerId !== undefined) {
				window.clearTimeout(timerId);
			}
		};
	}, [shouldMount, rootMargin, idleTimeoutMs]);

	return { ref, shouldMount };
}
