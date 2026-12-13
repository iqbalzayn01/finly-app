import type { Route } from "./+types/well-known-devtools";

/**
 * Resource route for Chrome DevTools automatic workspace discovery and other `.well-known` probes.
 * Prevents React Router from logging unmatched-route 404 exceptions on `/.well-known/appspecific/com.chrome.devtools.json`.
 */
export function loader({ request }: Route.LoaderArgs) {
	const { pathname } = new URL(request.url);
	if (pathname === "/.well-known/appspecific/com.chrome.devtools.json") {
		return Response.json(
			{},
			{
				status: 200,
				headers: { "Cache-Control": "no-store" },
			},
		);
	}

	return Response.json(
		{ error: "Not found" },
		{
			status: 404,
			headers: { "Cache-Control": "no-store" },
		},
	);
}

export function action() {
	return Response.json({ error: "Method not allowed" }, { status: 405 });
}
