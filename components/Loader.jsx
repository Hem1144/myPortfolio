export function Loader({ label = "Loading" }) {
	return (
		<div role="status" aria-live="polite" className="flex-center flex-col gap-4 py-16">
			<span
				aria-hidden="true"
				className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-accent-400"
			/>
			<span className="text-sm text-mist-dim">{label}…</span>
		</div>
	);
}
