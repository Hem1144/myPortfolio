"use client";

import { IoArrowUp } from "react-icons/io5";

export function ScrollTop() {
	const onClick = () =>
		window.scrollTo({
			top: 0,
			behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
		});

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label="Scroll back to top"
			title="Back to top"
			className="flex-center h-11 w-11 rounded-full border border-line bg-glass text-mist transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400"
		>
			<IoArrowUp size={18} />
		</button>
	);
}
