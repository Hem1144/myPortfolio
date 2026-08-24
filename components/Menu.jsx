"use client";

import { MENU_OPTIONS } from "../constants";

/**
 * Shared navigation list. Rendered horizontally in the desktop header and
 * vertically inside the mobile drawer.
 *
 * Links are plain anchors: `scroll-behavior` and `scroll-padding-top` in
 * base.css give smooth, header-aware scrolling without any JS.
 */
export function Menu({ orientation = "horizontal", activeId = "", onNavigate = () => {} }) {
	if (MENU_OPTIONS.length === 0) return null;

	const isVertical = orientation === "vertical";

	return (
		<nav aria-label="Section navigation">
			<ul
				className={isVertical ? "flex flex-col gap-1" : "flex items-center gap-1 rounded-full p-1"}
			>
				{MENU_OPTIONS.map((item) => {
					const isActive = activeId === item.url.replace("#", "");

					return (
						<li key={item.id}>
							<a
								href={item.url}
								onClick={onNavigate}
								aria-current={isActive ? "true" : undefined}
								className={`relative block rounded-full transition-colors duration-300 ${
									isVertical ? "px-4 py-3 text-2xl font-semibold" : "px-4 py-2 text-sm font-medium"
								} ${
									isActive
										? "text-accent-300 bg-accent-400/10"
										: "text-mist hover:text-mist-bright hover:bg-glass-strong"
								}`}
							>
								{item.name}
							</a>
						</li>
					);
				})}
			</ul>
		</nav>
	);
}
