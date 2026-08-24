"use client";

import { FiMail, FiMapPin } from "react-icons/fi";
import { ConnectMedia, ScrollTop } from "components";
import { PROFILE } from "../constants";

export function AppFooter() {
	const year = new Date().getFullYear();

	return (
		<footer className="border-t border-line">
			<div className="container-md py-12">
				<div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
					<div className="flex flex-col gap-3">
						<p className="text-lg font-bold">{PROFILE.name}</p>
						<p className="text-sm text-mist">{PROFILE.title}</p>

						<div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mist-dim">
							<span className="inline-flex items-center gap-2">
								<FiMapPin aria-hidden="true" />
								{PROFILE.location}
							</span>
							<a
								href={`mailto:${PROFILE.email}`}
								className="inline-flex items-center gap-2 transition-colors hover:text-accent-400"
							>
								<FiMail aria-hidden="true" />
								{PROFILE.email}
							</a>
						</div>
					</div>

					<div className="flex items-center gap-4">
						<ConnectMedia />
						<ScrollTop />
					</div>
				</div>

				<div className="mt-10 border-t border-line pt-6 text-sm text-mist-dim">
					<p>
						&copy; {year} {PROFILE.name}. Built with Next.js and Tailwind CSS.
					</p>
				</div>
			</div>
		</footer>
	);
}
