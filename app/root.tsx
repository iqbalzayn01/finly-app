import interLatinWoff2 from "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url";
import plusJakartaLatinWoff2 from "@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2?url";
import {
	isRouteErrorResponse,
	Link,
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
} from "react-router";
import { AmbientBackdrop } from "~/components/brand";
import { Button } from "~/components/ui/button";
import { Toaster } from "~/components/ui/toast";
import { FinlyProvider, ThemeProvider } from "~/lib/finly-context";
import type { Route } from "./+types/root";
import "./styles/style.css";

export const links: Route.LinksFunction = () => [
	{ rel: "icon", href: "/brand-mark.svg", type: "image/svg+xml" },
	{
		rel: "preload",
		as: "font",
		type: "font/woff2",
		href: interLatinWoff2,
		crossOrigin: "anonymous",
	},
	{
		rel: "preload",
		as: "font",
		type: "font/woff2",
		href: plusJakartaLatinWoff2,
		crossOrigin: "anonymous",
	},
];

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("finly-theme");var d=t==="dark"||((!t||t==="system")&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d){document.documentElement.classList.add("dark");}}catch(e){}})();`;

export function Layout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<meta name="theme-color" content="#eff2ef" media="(prefers-color-scheme: light)" />
				<meta name="theme-color" content="#0f1312" media="(prefers-color-scheme: dark)" />
				<Meta />
				<Links />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: Synchronous theme script prevents FOUC before hydration */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
			</head>
			<body>
				{children}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	);
}

export default function App() {
	return (
		<ThemeProvider>
			<FinlyProvider>
				<Toaster>
					<Outlet />
				</Toaster>
			</FinlyProvider>
		</ThemeProvider>
	);
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
	let message = "Something went wrong";
	let details = "An unexpected error occurred in Finly.";
	let stack: string | undefined;

	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "Page not found" : "Error";
		details =
			error.status === 404
				? "The requested workspace view could not be found."
				: error.statusText || details;
	} else if (import.meta.env.DEV && error && error instanceof Error) {
		details = error.message;
		stack = error.stack;
	}

	return (
		<div className="relative isolate min-h-dvh">
			<AmbientBackdrop />
			<main className="relative z-10 mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-4 p-8 text-center">
				<div className="glass-surface glass-rim rounded-[28px] p-8">
					<h1 className="type-h1 text-foreground">{message}</h1>
					<p className="mt-2 type-body text-muted-foreground">{details}</p>
					{stack && (
						<pre className="mt-4 max-h-60 overflow-auto rounded-2xl bg-glass-subtle p-4 text-left text-xs text-muted-foreground">
							<code>{stack}</code>
						</pre>
					)}
					<Button render={<Link to="/" />} nativeButton={false} className="mt-5">
						Back to Dashboard
					</Button>
				</div>
			</main>
		</div>
	);
}
