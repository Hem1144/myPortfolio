"use client";

import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { HiArrowDownTray } from "react-icons/hi2";
import { ConnectMedia, Reveal, SectionHeading } from "components";
import { PROFILE } from "../../../constants";

export function ContactSection() {
	return (
		<section id="contact" className="section">
			<SectionHeading
				eyebrow="Contact"
				title="Let's build something intelligent"
				lede={
					PROFILE.availability.open
						? "I'm currently open to AI/ML and full-stack engineering roles, and happy to talk about interesting problems either way."
						: "Always happy to talk about AI systems, engineering, or an interesting problem."
				}
			/>

			<Reveal delay={0.1} className="mt-12">
				<div className="card relative overflow-hidden p-8 md:p-12">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-accent-400/20 to-transparent blur-3xl"
					/>

					<div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
						<div className="flex flex-col gap-5">
							<a
								href={`mailto:${PROFILE.email}`}
								className="group inline-flex items-center gap-3 text-xl font-semibold transition-colors hover:text-accent-300 sm:text-2xl"
							>
								<FiMail aria-hidden="true" className="shrink-0 text-accent-400" />
								<span className="break-all">{PROFILE.email}</span>
								<FiArrowUpRight
									aria-hidden="true"
									className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
								/>
							</a>

							<div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-mist">
								<a
									href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}
									className="inline-flex items-center gap-2 transition-colors hover:text-accent-400"
								>
									<FiPhone aria-hidden="true" />
									{PROFILE.phone}
								</a>
								<span className="inline-flex items-center gap-2">
									<FiMapPin aria-hidden="true" />
									{PROFILE.location} · {PROFILE.locationNote}
								</span>
							</div>

							<div className="pt-2">
								<ConnectMedia />
							</div>
						</div>

						<div className="flex flex-col gap-3 md:shrink-0">
							<a href={`mailto:${PROFILE.email}`} className="btn-primary">
								Get in touch
								<FiArrowUpRight aria-hidden="true" />
							</a>
							<a href={PROFILE.resumeFile} download className="btn-ghost">
								<HiArrowDownTray aria-hidden="true" />
								Download CV
							</a>
						</div>
					</div>
				</div>
			</Reveal>
		</section>
	);
}
