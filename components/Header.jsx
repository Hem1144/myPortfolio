"use client";

import { HiArrowDownTray } from "react-icons/hi2";
import { Logo, Menu, MobileMenu, ConnectMedia } from "components";
import { useActiveSection, useScrolled } from "hooks";
import { MENU_OPTIONS, PROFILE } from "../constants";

/* Module-level constant: a new array each render would restart the observer. */
const SECTION_IDS = MENU_OPTIONS.map((item) => item.url.replace("#", ""));

export function AppHeader() {
	const activeId = useActiveSection(SECTION_IDS);
	const scrolled = useScrolled(24);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out-expo ${
				scrolled
					? "border-b border-line bg-ink-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-ink-950/60"
					: "border-b border-transparent bg-transparent"
			}`}
		>
			<div className="container-md">
				<div className="flex h-16 items-center justify-between gap-4 sm:h-20">
					<Logo />

					{/* Desktop navigation */}
					<div className="hidden items-center gap-2 md:flex">
						<div className="rounded-full border border-line bg-glass p-1 backdrop-blur-sm">
							<Menu activeId={activeId} />
						</div>
					</div>

					<div className="flex items-center gap-3">
						<div className="hidden lg:block">
							<ConnectMedia size="sm" />
						</div>

						<a
							href={PROFILE.resumeFile}
							download
							className="btn-primary hidden !min-h-[40px] !px-4 sm:inline-flex"
						>
							<HiArrowDownTray aria-hidden="true" className="text-base" />
							Résumé
						</a>

						<MobileMenu activeId={activeId} />
					</div>
				</div>
			</div>
		</header>
	);
}
