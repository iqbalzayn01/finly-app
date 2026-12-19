import { data, Link } from "react-router";
import { AmbientBackdrop, FinlyLogoLockup } from "~/components/brand";
import { Button } from "~/components/ui/button";

export function meta() {
	return [{ title: "Finly — Page Not Found" }];
}

export function loader() {
	return data(null, { status: 404 });
}

export default function NotFoundPage() {
	return (
		<div className="relative isolate min-h-dvh">
			<AmbientBackdrop />
			<main className="relative z-10 mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-6 px-5 py-12 text-center">
				<div className="glass-surface glass-rim flex w-full flex-col items-center gap-4 rounded-[var(--radius-bento-lg)] p-8">
					<FinlyLogoLockup size={40} />
					<div className="mt-2">
						<h1 className="type-h1 text-foreground">Page not found</h1>
						<p className="mt-2 type-body text-muted-foreground">
							The requested workspace view could not be found.
						</p>
					</div>
					<Button render={<Link to="/" />} nativeButton={false} className="mt-2">
						Back to Dashboard
					</Button>
				</div>
			</main>
		</div>
	);
}
