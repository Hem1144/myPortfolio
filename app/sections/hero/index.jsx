"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { HiArrowDownTray } from "react-icons/hi2";
import { ConnectMedia, Reveal } from "components";
import { HIGHLIGHTS, PROFILE } from "../../../constants";

const ROTATE_MS = 3200;

export function HeroSection() {
	const [roleIndex, setRoleIndex] = useState(0);
	const shouldReduceMotion = useReducedMotion();

	useEffect(() => {
		if (shouldReduceMotion) return;

		const timer = setInterval(
			() => setRoleIndex((index) => (index + 1) % PROFILE.roles.length),
			ROTATE_MS
		);

		return () => clearInterval(timer);
	}, [shouldReduceMotion]);

	return (
		<section id="hero" className="relative scroll-mt-24 pb-20 pt-28 md:pb-28 md:pt-36">
			{/* Decorative technical grid behind the hero only. */}
			<div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0 -z-10" />

			<div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
				{/* ── Copy ─────────────────────────────────────────────────────── */}
				<div className="flex flex-col items-start gap-6">
					{PROFILE.availability.open && (
						<Reveal>
							<span className="inline-flex items-center gap-2.5 rounded-full border border-accent-400/30 bg-accent-400/10 px-4 py-1.5 text-xs font-semibold text-accent-200">
								<span className="relative flex h-2 w-2">
									<span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-accent-400" />
									<span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
								</span>
								{PROFILE.availability.label}
							</span>
						</Reveal>
					)}

					<Reveal delay={0.06}>
						<h1 className="text-4xl font-bold leading-[1.08] sm:text-5xl xl:text-6xl">
							Hi, I&apos;m <mark>{PROFILE.name}</mark>
							<span className="mt-3 block text-mist-bright">{PROFILE.title}</span>
						</h1>
					</Reveal>

					{/* Rotating capability line. */}
					<Reveal delay={0.12} className="w-full">
						<p className="flex min-h-[3.5rem] flex-wrap items-baseline gap-x-2 text-lg text-mist sm:text-xl">
							<span className="text-mist-dim">I</span>
							<AnimatePresence mode="wait" initial={false}>
								<m.span
									key={roleIndex}
									initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
									animate={{ opacity: 1, y: 0 }}
									exit={shouldReduceMotion ? undefined : { opacity: 0, y: -12 }}
									transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
									className="font-semibold text-accent-300"
								>
									{PROFILE.roles[roleIndex]}
								</m.span>
							</AnimatePresence>
							<span aria-hidden="true" className="animate-caret font-semibold text-accent-400">
								_
							</span>
						</p>
					</Reveal>

					<Reveal delay={0.18}>
						<p className="lede">{PROFILE.tagline}</p>
					</Reveal>

					<Reveal delay={0.24}>
						<div className="flex items-center gap-2 text-sm text-mist-dim">
							<FiMapPin aria-hidden="true" />
							<span>{PROFILE.location}</span>
							<span aria-hidden="true" className="text-mist-dim/50">
								•
							</span>
							<span>{PROFILE.locationNote}</span>
						</div>
					</Reveal>

					<Reveal delay={0.3}>
						<div className="flex flex-wrap items-center gap-3">
							<a href="#projects" className="btn-primary">
								View my work
								<FiArrowUpRight aria-hidden="true" className="text-base" />
							</a>
							<a href={PROFILE.resumeFile} download className="btn-ghost">
								<HiArrowDownTray aria-hidden="true" className="text-base" />
								Download CV
							</a>
							<div className="ml-1">
								<ConnectMedia />
							</div>
						</div>
					</Reveal>
				</div>

				{/* ── Portrait ─────────────────────────────────────────────────── */}
				<Reveal delay={0.2} y={32} className="flex justify-center lg:justify-end">
					<div className="relative">
						<div
							aria-hidden="true"
							className="absolute -inset-6 -z-10 rounded-full bg-gradient-to-tr from-accent-500/25 via-cyanic/15 to-transparent blur-3xl"
						/>

						<div className="relative h-64 w-64 overflow-hidden rounded-full border border-line-strong bg-glass p-1.5 shadow-lift sm:h-80 sm:w-80">
							<div className="relative h-full w-full overflow-hidden rounded-full">
								<Image
									src="/p.jpg"
									alt={`Portrait of ${PROFILE.name}`}
									fill
									sizes="(max-width: 640px) 16rem, 20rem"
									className="object-cover"
									priority
								/>
							</div>
						</div>

						{/* Floating credential card */}
						<div className="absolute -bottom-4 -left-6 animate-float rounded-2xl border border-line bg-ink-900/90 px-4 py-3 shadow-lift backdrop-blur-md sm:-left-10">
							<p className="text-xs font-semibold uppercase tracking-wider text-accent-400">
								MSc Artificial Intelligence
							</p>
							<p className="text-sm text-mist">University of East London</p>
						</div>
					</div>
				</Reveal>
			</div>

			{/* ── Proof-point strip ──────────────────────────────────────────── */}
			<Reveal delay={0.36} className="mt-16 md:mt-24">
				<dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
					{HIGHLIGHTS.map((item) => (
						<div key={item.label} className="bg-ink-900/60 px-5 py-6 backdrop-blur-sm">
							<dt className="text-2xl font-bold gradient-text sm:text-3xl">{item.value}</dt>
							<dd className="mt-1.5 text-sm font-medium text-mist-bright">{item.label}</dd>
							<dd className="mt-0.5 text-xs text-mist-dim">{item.sub}</dd>
						</div>
					))}
				</dl>
			</Reveal>
		</section>
	);
}
