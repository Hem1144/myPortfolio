"use client";

export default function Error({ error, reset }) {
	return (
		<main className="container-md flex min-h-[60vh] flex-col items-center justify-center gap-5 pt-24 text-center">
			<h1 className="text-3xl font-bold">Something went wrong</h1>
			<p className="max-w-prose text-sm text-mist">{error?.message ?? "Unknown error"}</p>
			<button type="button" className="btn-primary" onClick={() => reset()}>
				Try again
			</button>
		</main>
	);
}
