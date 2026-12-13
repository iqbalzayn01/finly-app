import { cn } from "cn";
import { useState } from "react";
import { useNavigate } from "react-router";
import { MaterialSymbol } from "~/components/ui/material-symbol";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { Separator } from "~/components/ui/separator";
import { useFinlyActions, useFinlyWorkspace } from "~/lib/finly-context";

export function WorkspaceSwitcherControl() {
	const { workspaces, activeWorkspace } = useFinlyWorkspace();
	const { setActiveWorkspaceId } = useFinlyActions();
	const navigate = useNavigate();
	const [open, setOpen] = useState(false);

	const trigger = (
		<button
			type="button"
			className="glass-elevated glass-rim inline-flex h-11 items-center gap-2.5 rounded-full pr-3.5 pl-2 text-left transition-colors hover:bg-glass-popover"
		>
			<span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[11px] font-bold text-primary">
				{activeWorkspace.initials}
			</span>
			<span className="max-w-[190px] truncate text-[13px] font-semibold text-foreground sm:max-w-[210px]">
				{activeWorkspace.subtitle}
			</span>
			<MaterialSymbol
				name={open ? "keyboard_arrow_up" : "keyboard_arrow_down"}
				size={14}
				className="text-muted-foreground"
			/>
		</button>
	);

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger render={trigger} />
			<PopoverContent align="end" side="bottom" sideOffset={10} className="w-[304px] p-3.5">
				<p className="px-1.5 text-[10.5px] font-bold tracking-[0.08em] text-[var(--text-muted)] uppercase">
					SWITCH WORKSPACE
				</p>

				<div className="flex flex-col gap-1.5">
					{workspaces.map((ws) => {
						const active = ws.id === activeWorkspace.id;
						return (
							<button
								key={ws.id}
								type="button"
								onClick={() => {
									setActiveWorkspaceId(ws.id);
									setOpen(false);
								}}
								className={cn(
									"flex w-full items-center justify-between gap-2.5 rounded-[16px] border px-3 py-2.5 text-left transition-colors",
									active
										? "border-[var(--border-input-hover)] bg-brand-tint"
										: "glass-subtle border-[var(--border-subtle)] hover:bg-brand-tint/60",
								)}
							>
								<div className="flex min-w-0 items-center gap-2.5">
									<span
										className={cn(
											"flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold",
											active
												? "bg-primary text-primary-foreground"
												: "bg-neutral-glass text-foreground",
										)}
									>
										{ws.initials}
									</span>
									<div className="min-w-0">
										<p className="truncate text-[13px] font-semibold text-foreground">{ws.name}</p>
										<p className="truncate text-[11.5px] text-muted-foreground">{ws.planBadge}</p>
									</div>
								</div>
								{active && <MaterialSymbol name="check" size={16} className="text-primary" />}
							</button>
						);
					})}
				</div>

				<Separator />

				<button
					type="button"
					onClick={() => {
						setOpen(false);
						navigate("/empty");
					}}
					className="px-2 py-1 text-left text-[12.5px] font-semibold text-brand-link hover:underline"
				>
					+ Create New Workspace
				</button>
			</PopoverContent>
		</Popover>
	);
}
