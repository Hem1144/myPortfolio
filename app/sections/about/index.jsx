"use client";

import { FiExternalLink } from "react-icons/fi";
import { Reveal, SectionHeading } from "components";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE } from "../../../constants";

export function AboutSection() {
	return (
		<section id="about" className="section">
			<SectionHeading
				eyebrow="About"
				title="Research-minded, production-focused"
				lede={PROFILE.summary}
			/>

			<div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
				<Column title="Experience">
					{EXPERIENCE.map((job, index) => (
						<Reveal key={`${job.company}-${job.start}`} delay={index * 0.06}>
							<article className="relative">
								<span aria-hidden="true" className="timeline-dot" />

								<p className="font-mono text-xs uppercase tracking-wider text-accent-400">
									{job.start} — {job.end}
								</p>

								<h4 className="mt-2 text-lg font-semibold">{job.role}</h4>
								<p className="text-sm text-mist">
									{job.company} · {job.location}
								</p>

								<ul className="mt-4 flex flex-col gap-2">
									{job.bullets.map((bullet) => (
										<li key={bullet} className="flex gap-2.5 text-sm leading-relaxed text-mist">
											<span
												aria-hidden="true"
												className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-400/70"
											/>
											{bullet}
										</li>
									))}
								</ul>

								<div className="mt-4 flex flex-wrap gap-2">
									{job.stack.map((tech) => (
										<span key={tech} className="chip">
											{tech}
										</span>
									))}
								</div>
							</article>
						</Reveal>
					))}
				</Column>

				<Column title="Education">
					{EDUCATION.map((item, index) => (
						<Reveal key={item.institution} delay={index * 0.06}>
							<article className="relative">
								<span aria-hidden="true" className="timeline-dot" />

								<div className="flex flex-wrap items-center gap-3">
									<p className="font-mono text-xs uppercase tracking-wider text-accent-400">
										{item.start} — {item.end}
									</p>
									{item.featured && (
										<span className="chip chip-core !text-[11px] uppercase tracking-wider">
											Latest
										</span>
									)}
								</div>

								<h4
									className={`mt-2 font-semibold ${
										item.featured ? "text-xl gradient-text" : "text-lg"
									}`}
								>
									{item.degree}
								</h4>

								<p className="text-sm text-mist">
									{item.institution} · {item.location}
								</p>

								{item.result && <p className="mt-1 text-sm text-mist-dim">Result: {item.result}</p>}

								{item.modules.length > 0 && (
									<div className="mt-4 flex flex-wrap gap-2">
										{item.modules.map((mod) => (
											<span key={mod} className="chip">
												{mod}
											</span>
										))}
									</div>
								)}
							</article>
						</Reveal>
					))}

					{/* Certifications sit under education — same "credentials" story. */}
					<Reveal delay={0.2}>
						<div className="relative">
							<span aria-hidden="true" className="timeline-dot !border-line-strong" />
							<h4 className="text-lg font-semibold">Certifications</h4>

							<ul className="mt-4 flex flex-col gap-2.5">
								{CERTIFICATIONS.map((cert) => (
									<li key={cert.name}>
										<a
											href={cert.url}
											target="_blank"
											rel="noreferrer noopener"
											className="btn-quiet group"
										>
											<span className="text-left">{cert.name}</span>
											<FiExternalLink
												aria-hidden="true"
												className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
											/>
										</a>
									</li>
								))}
							</ul>
						</div>
					</Reveal>
				</Column>
			</div>
		</section>
	);
}

function Column({ title, children }) {
	return (
		<div>
			<Reveal>
				<h3 className="mb-8 text-sm font-semibold uppercase tracking-[0.18em] text-mist-dim">
					{title}
				</h3>
			</Reveal>

			<div className="timeline flex flex-col gap-10">{children}</div>
		</div>
	);
}
