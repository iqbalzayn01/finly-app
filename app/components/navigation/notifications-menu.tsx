import { lazy, Suspense, useState } from "react";
import { Button } from "~/components/ui/button";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { useIsMobile } from "~/hooks/use-mobile";
import { useFinlyNotifications } from "~/lib/finly-context";

const LazyMobileDrawer = lazy(() =>
	Promise.all([
		import("~/components/ui/drawer"),
		import("~/components/navigation/notifications-panel-body"),
	]).then(([drawerMod, bodyMod]) => ({
		default: function NotificationsMobileDrawer({
			open,
			onOpenChange,
		}: {
			open: boolean;
			onOpenChange: (open: boolean) => void;
		}) {
			return (
				<drawerMod.Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
					<drawerMod.DrawerContent className="px-5 pt-2 pb-6">
						<drawerMod.DrawerHeader className="sr-only">
							<drawerMod.DrawerTitle>Notifications</drawerMod.DrawerTitle>
							<drawerMod.DrawerDescription>
								Recent invoice and cashflow alerts
							</drawerMod.DrawerDescription>
						</drawerMod.DrawerHeader>
						{open ? <bodyMod.NotificationsPanelBody onClose={() => onOpenChange(false)} /> : null}
					</drawerMod.DrawerContent>
				</drawerMod.Drawer>
			);
		},
	})),
);

const LazyDesktopPopover = lazy(() =>
	import("~/components/navigation/notifications-popover").then((mod) => ({
		default: mod.NotificationsDesktopPopover,
	})),
);

const prefetchMobileDrawer = () => {
	void import("~/components/ui/drawer");
	void import("~/components/navigation/notifications-panel-body");
};

const prefetchDesktopPopover = () => {
	void import("~/components/navigation/notifications-popover");
};

export function NotificationsControl({ buttonSize = "icon" }: { buttonSize?: "icon" | "icon-lg" }) {
	const { unreadCount } = useFinlyNotifications();
	const isMobile = useIsMobile();
	const [open, setOpen] = useState(false);
	const [hasOpenedMobile, setHasOpenedMobile] = useState(false);
	const [desktopMounted, setDesktopMounted] = useState(false);

	const iconContent = (
		<>
			<MaterialSymbol name="notifications" size={18} />
			{unreadCount > 0 && (
				<span
					aria-hidden="true"
					className="absolute top-2 right-2 size-[7px] rounded-full bg-primary ring-2 ring-[var(--bg-canvas-base)]"
				/>
			)}
		</>
	);

	if (isMobile) {
		return (
			<>
				<Button
					variant="outline"
					size={buttonSize}
					aria-label="Open notifications"
					className="relative size-9 rounded-full md:size-11"
					onPointerEnter={prefetchMobileDrawer}
					onFocus={prefetchMobileDrawer}
					onClick={() => {
						setHasOpenedMobile(true);
						setOpen(true);
					}}
				>
					{iconContent}
				</Button>
				{hasOpenedMobile ? (
					<Suspense fallback={null}>
						<LazyMobileDrawer open={open} onOpenChange={setOpen} />
					</Suspense>
				) : null}
			</>
		);
	}

	const triggerPlain = (
		<Button
			variant="outline"
			size={buttonSize}
			aria-label="Open notifications"
			className="relative size-9 rounded-full md:size-11"
		>
			{iconContent}
		</Button>
	);

	if (desktopMounted) {
		return (
			<Suspense fallback={triggerPlain}>
				<LazyDesktopPopover open={open} onOpenChange={setOpen} trigger={triggerPlain} />
			</Suspense>
		);
	}

	return (
		<Button
			variant="outline"
			size={buttonSize}
			aria-label="Open notifications"
			className="relative size-9 rounded-full md:size-11"
			onPointerEnter={() => {
				prefetchDesktopPopover();
				setDesktopMounted(true);
			}}
			onFocus={() => {
				prefetchDesktopPopover();
				setDesktopMounted(true);
			}}
			onClick={() => {
				setDesktopMounted(true);
				setOpen(true);
			}}
		>
			{iconContent}
		</Button>
	);
}
