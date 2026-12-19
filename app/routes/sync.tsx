import { cn } from "cn";
import { useNavigate } from "react-router";
import { Icon3D, StatusPill } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { toast } from "~/components/ui/toast";
import { useFinlyActions, useFinlyAppMeta } from "~/lib/finly-context";

export function meta() {
	return [{ title: "Finly — Workspace Sync Status" }];
}

export default function SyncRecoveryPage() {
	const { bankFeeds } = useFinlyAppMeta();
	const { reconnectFeed, syncFeed } = useFinlyActions();
	const navigate = useNavigate();

	const liveCount = bankFeeds.filter((f) => f.status !== "paused").length - 1; // Wise + BCA (excluding Local Vault)
	const pausedFeed = bankFeeds.find((f) => f.status === "paused");

	return (
		<div className="flex flex-col gap-[var(--gutter-bento)]">
			{/* Header */}
			<header className="flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="type-h1 text-foreground">Workspace Sync Status</h1>
					<p className="type-body-sm text-muted-foreground">
						Connected bank accounts and offline backup
					</p>
				</div>

				<div className="flex items-center gap-2.5">
					<StatusPill tone="positive" dot>
						Saved Offline
					</StatusPill>
					<Button
						variant="outline"
						onClick={() => {
							if (pausedFeed) reconnectFeed(pausedFeed.id);
							else {
								toast.add({
									title: "All feeds up to date",
									description: "Wise USD and BCA Business Checking are live.",
									type: "success",
								});
							}
						}}
					>
						Re-check All Feeds
					</Button>
				</div>
			</header>

			{/* Sync Health Summary Row (hidden mobile matching prototype + DESIGN.figcraft) */}
			<section className="hidden md:grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-3">
				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs text-muted-foreground">Active Bank Feeds</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{pausedFeed ? "1 / 2 Live" : "2 / 2 Live"}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{pausedFeed ? "Wise USD synced · BCA paused" : "Wise USD & BCA synced"}
						</p>
					</div>
					<Icon3D name="glass-wallet" size={52} />
				</div>

				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs text-muted-foreground">Action Required</p>
						<p className="mt-1 type-kpi-card text-foreground">
							{pausedFeed ? "1 Connection" : "All Clear"}
						</p>
						<p className="mt-1 text-xs text-muted-foreground">
							{pausedFeed ? "Connection expired 2h ago" : "Zero expired tokens"}
						</p>
					</div>
					<Icon3D name="security-shield" size={52} />
				</div>

				<div className="glass-surface glass-rim flex items-center justify-between gap-4 rounded-[var(--radius-bento)] p-5">
					<div>
						<p className="text-xs text-muted-foreground">Offline Backup</p>
						<p className="mt-1 type-kpi-card text-positive-text">100% Safe</p>
						<p className="mt-1 text-xs text-muted-foreground">
							32 Nov entries &amp; receipts intact
						</p>
					</div>
					<Icon3D name="safe-vault" size={52} />
				</div>
			</section>

			{/* Center Recovery Bento */}
			<section className="glass-surface glass-rim flex flex-col items-center justify-center rounded-[var(--radius-bento-lg)] p-8 text-center md:p-10">
				<div className="flex size-20 items-center justify-center rounded-full bg-neutral-glass">
					<Icon3D name="security-shield" size={56} priority />
				</div>

				<StatusPill tone={pausedFeed ? "outline" : "positive"} dot className="mt-4">
					{pausedFeed
						? "Sync Paused · BCA Business Checking (···· 4821)"
						: `All ${Math.max(2, liveCount + 1)} Feeds Synced & Verified`}
				</StatusPill>

				<h2 className="mt-4 type-h2 text-foreground">
					{pausedFeed ? "Bank feed sync paused" : "Bank feeds healthy"}
				</h2>
				<p className="mt-2 max-w-md type-body text-muted-foreground">
					{pausedFeed
						? "Your data is safe offline. Sign in again to restore automatic bank syncing."
						: "Both Wise USD and BCA Business Checking are syncing smoothly every 15 minutes."}
				</p>

				<div className="glass-subtle mt-5 rounded-full border border-[var(--border-subtle)] px-4 py-2 text-xs text-muted-foreground">
					Last synced Nov 29, 09:42 · 32 entries saved offline
				</div>

				<div className="mt-6 flex flex-wrap justify-center gap-3">
					<Button
						onClick={() => {
							if (pausedFeed) reconnectFeed(pausedFeed.id);
							else navigate("/");
						}}
					>
						{pausedFeed ? "Retry Sync" : "Return to Dashboard"}
					</Button>
					<Button variant="outline" onClick={() => navigate("/transactions")}>
						Work Offline
					</Button>
				</div>
			</section>

			{/* Connected Feed Diagnostics */}
			<section className="grid grid-cols-1 gap-[var(--gutter-bento)] md:grid-cols-3">
				{bankFeeds.map((feed) => (
					<div
						key={feed.id}
						className={cn(
							"glass-surface glass-rim flex flex-col justify-between gap-4 rounded-[var(--radius-bento)] p-5",
							feed.status === "vault" && "hidden md:flex",
						)}
					>
						<div>
							<div className="flex items-center justify-between gap-2">
								<h3 className="text-sm font-semibold text-foreground">{feed.name}</h3>
								<StatusPill tone={feed.status === "paused" ? "outline" : "positive"}>
									{feed.badgeLabel}
								</StatusPill>
							</div>
							<p className="mt-2 text-xs text-muted-foreground">{feed.description}</p>
						</div>

						{feed.status === "paused" ? (
							<button
								type="button"
								onClick={() => reconnectFeed(feed.id)}
								className="text-left text-xs font-semibold text-brand-link hover:underline"
							>
								{feed.actionLabel}
							</button>
						) : feed.status === "vault" ? (
							<button
								type="button"
								onClick={() =>
									toast.add({
										title: "Offline backup downloaded",
										description: "32 encrypted entries exported locally.",
										type: "success",
									})
								}
								className="text-left text-xs font-semibold text-brand-link hover:underline"
							>
								{feed.actionLabel}
							</button>
						) : (
							<button
								type="button"
								onClick={() => syncFeed(feed.id)}
								className="text-left text-xs font-semibold text-brand-link hover:underline"
							>
								{feed.actionLabel}
							</button>
						)}
					</div>
				))}
			</section>
		</div>
	);
}
