"use client";

import { Reveal, SectionHeading } from "components";
import { SKILL_GROUPS } from "../../../constants";

/**
 * Tailwind cannot build class names from runtime values, so each accent maps to
 * a complete, statically-analysable set of classes.
 */
const ACCENTS = {
	emerald: { text: "text-accent-400", ring: "ring-accent-400/25", glow: "from-accent-400/20" },
	cyan: { text: "text-cyanic", ring: "ring-cyanic/25", glow: "from-cyanic/20" },
	violet: { text: "text-violetic", ring: "ring-violetic/25", glow: "from-violetic/20" },
	amber: { text: "text-amberic", ring: "ring-amberic/25", glow: "from-amberic/20" },
	sky: { text: "text-skyic", ring: "ring-skyic/25", glow: "from-skyic/20" },
	rose: { text: "text-rosic", ring: "ring-rosic/25", glow: "from-rosic/20" }
};

const CORE_SKILLS = SKILL_GROUPS.flatMap((group) =>
	group.items.filter((item) => item.core).map((item) => item.name)
);

export function SkillsSection() {
	return (
		<section id="skills" className="section">
			<SectionHeading
				eyebrow="Skills"
				title="From model to production"
				lede="Machine learning, deep learning and agentic AI sitting on top of three years of full-stack engineering — so the work does not stop at a notebook."
			/>

			{/* Continuous strip of headline skills. Two identical halves, so the
			    -50% translate lands exactly on the seam with no gap drift. */}
			<Reveal delay={0.1} className="fade-x mt-12 overflow-hidden">
				<div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
					{[0, 1].map((copy) => (
						<ul
							key={copy}
							aria-hidden={copy === 1 ? "true" : undefined}
							className="flex gap-3 pr-3"
						>
							{CORE_SKILLS.map((name) => (
								<li
									key={name}
									className="chip whitespace-nowrap !border-line-strong !px-4 !py-1.5 !text-sm"
								>
									{name}
								</li>
							))}
						</ul>
					))}
				</div>
			</Reveal>

			<div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
				{SKILL_GROUPS.map((group, index) => {
					const accent = ACCENTS[group.accent] ?? ACCENTS.emerald;

					return (
						<Reveal key={group.id} delay={index * 0.05}>
							<article className="card card-hover group h-full overflow-hidden p-6">
								<div
									aria-hidden="true"
									className={`pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gradient-to-br ${accent.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
								/>

								<header className="flex items-start gap-3">
									<span
										className={`flex-center h-10 w-10 shrink-0 rounded-xl bg-glass ring-1 ${accent.ring} ${accent.text}`}
									>
										<CategoryGlyph id={group.id} />
									</span>

									<div>
										<h3 className="text-base font-semibold leading-tight">{group.category}</h3>
										<p className="mt-1.5 text-sm leading-relaxed text-mist-dim">{group.blurb}</p>
									</div>
								</header>

								<ul className="mt-5 flex flex-wrap gap-2">
									{group.items.map((item) => (
										<li key={item.name} className={`chip ${item.core ? "chip-core" : ""}`}>
											{item.name}
										</li>
									))}
								</ul>
							</article>
						</Reveal>
					);
				})}
			</div>

			<Reveal delay={0.2} className="mt-6">
				<p className="flex items-center gap-2 text-xs text-mist-dim">
					<span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-400/60" />
					Highlighted chips are the tools I reach for first.
				</p>
			</Reveal>
		</section>
	);
}

/** Small geometric marks — inline so there is no icon-pack dependency. */
function CategoryGlyph({ id }) {
	const common = {
		width: 20,
		height: 20,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 1.6,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		"aria-hidden": "true"
	};

	switch (id) {
		case "ml":
			return (
				<svg {...common}>
					<circle cx="12" cy="12" r="3" />
					<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5L19 19M19 5l-2.5 2.5M7.5 16.5L5 19" />
				</svg>
			);
		case "dl":
			return (
				<svg {...common}>
					<circle cx="5" cy="6" r="2" />
					<circle cx="5" cy="18" r="2" />
					<circle cx="12" cy="12" r="2" />
					<circle cx="19" cy="6" r="2" />
					<circle cx="19" cy="18" r="2" />
					<path d="M7 6l3 5M7 18l3-5M14 11l3-4M14 13l3 4" />
				</svg>
			);
		case "agentic":
			return (
				<svg {...common}>
					<rect x="4" y="8" width="16" height="12" rx="3" />
					<path d="M12 4v4M9 14h.01M15 14h.01M2 12v3M22 12v3" />
				</svg>
			);
		case "mlops":
			return (
				<svg {...common}>
					<rect x="3" y="4" width="18" height="6" rx="2" />
					<rect x="3" y="14" width="18" height="6" rx="2" />
					<path d="M7 7h.01M7 17h.01" />
				</svg>
			);
		case "fullstack":
			return (
				<svg {...common}>
					<path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
				</svg>
			);
		case "data":
		default:
			return (
				<svg {...common}>
					<ellipse cx="12" cy="6" rx="8" ry="3" />
					<path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
				</svg>
			);
	}
}
