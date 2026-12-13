import type { ReactElement } from "react";
import { NotificationsPanelBody } from "~/components/navigation/notifications-panel-body";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";

export function NotificationsDesktopPopover({
	open,
	onOpenChange,
	trigger,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
	trigger: ReactElement;
}) {
	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			<PopoverTrigger render={trigger} />
			<PopoverContent
				align="end"
				sideOffset={10}
				className="w-[392px] max-w-[calc(100vw-24px)] p-5"
			>
				{open ? <NotificationsPanelBody onClose={() => onOpenChange(false)} /> : null}
			</PopoverContent>
		</Popover>
	);
}
