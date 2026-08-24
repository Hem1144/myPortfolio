"use client";

import Link from "next/link";
import { PROFILE, SITE_ROUTES } from "../constants";

export function Logo() {
	const [first, ...rest] = PROFILE.name.split(" ");

	return (
		<Link
			href={SITE_ROUTES.home}
			aria-label={`${PROFILE.name} — go to top`}
			className="group inline-flex items-center gap-3"
		>
			{/* Monogram tile */}
			<span
				aria-hidden="true"
				className="flex-center h-9 w-9 rounded-xl bg-gradient-to-br from-accent-400 to-cyanic text-sm font-black text-ink-950 shadow-glow transition-transform duration-300 ease-out-expo group-hover:rotate-6"
			>
				{PROFILE.name
					.split(" ")
					.map((part) => part[0])
					.join("")}
			</span>

			<span className="text-base font-bold tracking-tight sm:text-lg">
				{first} <span className="text-mist-dim">{rest.join(" ")}</span>
			</span>
		</Link>
	);
}
