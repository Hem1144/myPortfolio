"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { m, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { Reveal, SectionHeading } from "components";
import { PROJECT_CATEGORIES, VISIBLE_PROJECTS } from "../../../constants";

export function ProjectsSection() {
	const [category, setCategory] = useState("All");

	const filtered = useMemo(
		() =>
			category === "All"
				? VISIBLE_PROJECTS
				: VISIBLE_PROJECTS.filter((project) => project.category === category),
		[category]
	);

	return (
		<section id="projects" className="section">
			<SectionHeading
				eyebrow="Projects"
				title="Things I have built"
				lede="AI systems and production web applications. Each card links to the live build or the source where one is public."
			/>

			{/* Category filter */}
			<Reveal delay={0.08} className="mt-10">
				<div
					role="tablist"
					aria-label="Filter projects by category"
					className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-glass p-1"
				>
					{PROJECT_CATEGORIES.map((name) => {
						const isActive = category === name;

						return (
							<button
								key={name}
								type="button"
								role="tab"
								aria-selected={isActive}
								onClick={() => setCategory(name)}
								className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
									isActive
										? "bg-accent-400 text-ink-950"
										: "text-mist hover:bg-glass-strong hover:text-mist-bright"
								}`}
							>
								{name}
							</button>
						);
					})}
				</div>
			</Reveal>

			<m.div layout className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
				<AnimatePresence mode="popLayout">
					{filtered.map((project) => (
						<m.article
							key={project.id}
							layout
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, scale: 0.96 }}
							transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
							className="card card-hover group flex flex-col overflow-hidden"
						>
							<ProjectThumb project={project} />

							<div className="flex flex-1 flex-col gap-4 p-6">
								<header className="flex flex-col gap-2">
									<div className="flex items-center justify-between gap-3">
										<span className="font-mono text-xs uppercase tracking-wider text-accent-400">
											{project.category}
										</span>
										<span className="font-mono text-xs text-mist-dim">{project.year}</span>
									</div>

									<h3 className="text-lg font-semibold leading-snug">{project.title}</h3>
								</header>

								<p className="text-sm leading-relaxed text-mist">{project.summary}</p>

								<ul className="flex flex-col gap-1.5">
									{project.bullets.slice(0, 3).map((bullet) => (
										<li key={bullet} className="flex gap-2 text-xs leading-relaxed text-mist-dim">
											<span
												aria-hidden="true"
												className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-400/60"
											/>
											{bullet}
										</li>
									))}
								</ul>

								<div className="mt-auto flex flex-wrap gap-1.5 pt-2">
									{project.stack.map((tech) => (
										<span key={tech} className="chip !px-2.5 !py-0.5 !text-[11px]">
											{tech}
										</span>
									))}
								</div>

								{(project.liveUrl || project.repoUrl) && (
									<div className="flex items-center gap-4 border-t border-line pt-4">
										{project.liveUrl && (
											<a
												href={project.liveUrl}
												target="_blank"
												rel="noreferrer noopener"
												className="btn-quiet"
											>
												<FiExternalLink aria-hidden="true" />
												Live demo
											</a>
										)}
										{project.repoUrl && (
											<a
												href={project.repoUrl}
												target="_blank"
												rel="noreferrer noopener"
												className="btn-quiet"
											>
												<FiGithub aria-hidden="true" />
												Source
											</a>
										)}
									</div>
								)}
							</div>
						</m.article>
					))}
				</AnimatePresence>
			</m.div>
		</section>
	);
}

function ProjectThumb({ project }) {
	return (
		<div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-ink-900">
			{project.image ? (
				<Image
					src={project.image}
					alt={`${project.title} screenshot`}
					fill
					sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
					className="object-cover object-top transition-transform duration-500 ease-out-expo group-hover:scale-[1.04]"
				/>
			) : (
				<div
					aria-hidden="true"
					className="grid-bg flex-center h-full w-full bg-gradient-to-br from-accent-500/10 via-transparent to-cyanic/10"
				>
					<span className="font-mono text-4xl font-bold text-mist-dim/40">
						{project.title
							.replace(/[^A-Za-z ]/g, "")
							.split(" ")
							.filter(Boolean)
							.slice(0, 2)
							.map((word) => word[0])
							.join("")}
					</span>
				</div>
			)}

			{project.template && (
				<span className="chip chip-warn absolute left-3 top-3 !text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md">
					Template — replace
				</span>
			)}
		</div>
	);
}
