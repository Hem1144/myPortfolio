"use client";

import { Reveal } from "./Reveal";

/**
 * Consistent section header: small accent eyebrow, large title, optional lede.
 * Replaces the old HeadingDivider, which hard-coded its own text and ignored
 * the `title` prop it was given.
 */
export function SectionHeading({ eyebrow, title, lede, id }) {
	return (
		<Reveal className="flex flex-col gap-4">
			{eyebrow && (
				<span className="eyebrow">
					<span aria-hidden="true" className="h-px w-8 bg-accent-400" />
					{eyebrow}
				</span>
			)}

			<h2 id={id} className="text-3xl sm:text-4xl md:text-5xl font-bold">
				{title}
			</h2>

			{lede && <p className="lede">{lede}</p>}
		</Reveal>
	);
}
