import type { ReactElement } from "react";
import { useNavigate } from "react-router";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { Separator } from "~/components/ui/separator";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyAppMeta, useFinlyWorkspace } from "~/lib/finly-context";

export function AccountMenuPopover({
	variant,
	open,
	onOpenChange,
	trigger,
}: {
	variant: "sidebar" | "rail";
	open: boolean;
	onOpenChange: (open: boolean) => void;
	trigger: ReactElement;
}) {
	const { activeWorkspace } = useFinlyWorkspace();
	const { isAuthenticated } = useFinlyAppMeta();
	const { signOutSession } = useFinlyActions();
	const navigate = useNavigate();

	return (
		<Popover open={open} onOpenChange={onOpenChange}>
			<PopoverTrigger render={trigger} />
			<PopoverContent
				align="start"
				side={variant === "rail" ? "right" : "top"}
				sideOffset={10}
				className="w-[264px] rounded-[24px] p-[13px]"
			>
				{isAuthenticated ? (
					<div className="flex flex-col gap-1">
						<div className="px-2.5 py-1.5">
							<p className="truncate text-[13px] font-semibold text-foreground">Nadia Putri</p>
							<p className="truncate text-xs text-muted-foreground">nadia.putri@studio.id</p>
						</div>

						<Separator className="my-1" />

						<button
							type="button"
							onClick={() => {
								onOpenChange(false);
								navigate("/settings");
							}}
							className="flex h-9 w-full items-center gap-2.5 rounded-[12px] px-2.5 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-glass-subtle"
						>
							<MaterialSymbol name="person" size={18} className="text-muted-foreground" />
							<span>My Profile</span>
						</button>

						<button
							type="button"
							onClick={() => {
								onOpenChange(false);
								toast.add({
									title: "Finly Help & Shortcuts",
									description: "Press / to search ledger or Esc to close open drawers.",
									type: "info",
								});
							}}
							className="flex h-9 w-full items-center gap-2.5 rounded-[12px] px-2.5 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-glass-subtle"
						>
							<MaterialSymbol name="help" size={18} className="text-muted-foreground" />
							<span>Help</span>
						</button>

						<Separator className="my-1" />

						<button
							type="button"
							onClick={() => {
								signOutSession();
							}}
							className="flex h-9 w-full items-center gap-2.5 rounded-[12px] px-2.5 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-glass-subtle"
						>
							<MaterialSymbol name="logout" size={18} className="text-muted-foreground" />
							<span>Log Out</span>
						</button>
					</div>
				) : (
					<div className="flex flex-col gap-1">
						<div className="px-2.5 py-1.5">
							<p className="truncate text-[13px] font-semibold text-foreground">Guest Session</p>
							<p className="truncate text-xs text-muted-foreground">
								{activeWorkspace ? "Not signed in" : "Not signed in"}
							</p>
						</div>

						<Separator className="my-1" />

						<button
							type="button"
							onClick={() => {
								onOpenChange(false);
								toast.add({
									title: "Finly Help & Shortcuts",
									description: "Sign in to sync bank feeds and manage studio workspaces.",
									type: "info",
								});
							}}
							className="flex h-9 w-full items-center gap-2.5 rounded-[12px] px-2.5 text-left text-[13px] font-medium text-foreground transition-colors hover:bg-glass-subtle"
						>
							<MaterialSymbol name="help" size={18} className="text-muted-foreground" />
							<span>Help</span>
						</button>

						<Separator className="my-1" />

						<button
							type="button"
							onClick={() => {
								onOpenChange(false);
								navigate("/auth/sign-in");
							}}
							className="flex h-[38px] w-full items-center justify-between gap-2 rounded-[12px] border border-[var(--border-input-hover)] bg-brand-tint px-2.5 text-left transition-colors hover:opacity-90"
						>
							<span className="flex items-center gap-2 text-[13px] font-semibold text-brand-link">
								<MaterialSymbol name="login" size={18} className="text-primary" />
								<span>Log In</span>
							</span>
							<span className="rounded-full bg-brand-tint px-2 py-0.5 text-[11px] font-semibold text-brand-link">
								Auth Page
							</span>
						</button>
					</div>
				)}
			</PopoverContent>
		</Popover>
	);
}
