"use client";

import { useEffect, useState } from "react";

/**
 * Scroll-spy: returns the id of the section currently in the reading zone.
 *
 * The root margin pins the detection band just under the sticky header and
 * ignores the bottom two-thirds of the viewport, so the highlighted nav link
 * matches what the visitor is actually reading rather than whatever happens to
 * be scrolling into the bottom edge.
 */
export function useActiveSection(ids = []) {
	/* Empty until a section actually enters the band, so nothing is highlighted
	   while the visitor is still on the hero. */
	const [activeId, setActiveId] = useState("");

	useEffect(() => {
		const elements = ids
			.map((id) => document.getElementById(id))
			.filter((element) => element !== null);

		if (elements.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

				if (visible.length > 0) {
					setActiveId(visible[0].target.id);
				}
			},
			{ rootMargin: "-96px 0px -66% 0px", threshold: 0 }
		);

		elements.forEach((element) => observer.observe(element));

		return () => observer.disconnect();
	}, [ids]);

	return activeId;
}
