"use client";

import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { HiArrowDownTray } from "react-icons/hi2";
import { m, AnimatePresence } from "framer-motion";
import { ConnectMedia, Menu } from "components";
import { PROFILE } from "../constants";

export function MobileMenu({ activeId = "" }) {
	const [isOpen, setIsOpen] = useState(false);

	const close = () => setIsOpen(false);

	/* Lock background scroll and allow Escape to dismiss while the drawer is up. */
	useEffect(() => {
		document.body.style.overflow = isOpen ? "hidden" : "";

		const onKeyDown = (event) => {
			if (event.key === "Escape") close();
		};

		window.addEventListener("keydown", onKeyDown);

		return () => {
			document.body.style.overflow = "";
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [isOpen]);

	return (
		<>
			<button
				type="button"
				onClick={() => setIsOpen(true)}
				aria-label="Open menu"
				aria-expanded={isOpen}
				className="flex-center h-10 w-10 rounded-full border border-line bg-glass text-mist-bright transition-colors hover:bg-glass-strong md:hidden"
			>
				<FiMenu size={18} />
			</button>

			<AnimatePresence>
				{isOpen && (
					<m.div
						role="dialog"
						aria-modal="true"
						aria-label="Site menu"
						className="fixed inset-0 z-[60] bg-ink-950/95 backdrop-blur-xl md:hidden"
						initial={{ opacity: 0, y: "-4%" }}
						animate={{ opacity: 1, y: "0%" }}
						exit={{ opacity: 0, y: "-4%" }}
						transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
					>
						<div className="container-md flex h-16 items-center justify-end sm:h-20">
							<button
								type="button"
								onClick={close}
								aria-label="Close menu"
								className="flex-center h-10 w-10 rounded-full border border-line bg-glass text-mist-bright"
							>
								<FiX size={18} />
							</button>
						</div>

						<div className="container-md flex flex-col gap-10 pt-8">
							<Menu orientation="vertical" activeId={activeId} onNavigate={close} />

							<a href={PROFILE.resumeFile} download onClick={close} className="btn-primary w-full">
								<HiArrowDownTray aria-hidden="true" />
								Download Résumé
							</a>

							<div className="border-t border-line pt-8">
								<ConnectMedia />
							</div>
						</div>
					</m.div>
				)}
			</AnimatePresence>
		</>
	);
}
