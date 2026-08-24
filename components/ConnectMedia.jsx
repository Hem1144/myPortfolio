"use client";

import { SOCIAL_MEDIA } from "../constants";

export function ConnectMedia({ size = "md" }) {
	const isSmall = size === "sm";

	return (
		<ul className="flex items-center gap-2">
			{SOCIAL_MEDIA.map((item) => (
				<li key={item.id}>
					<a
						href={item.url}
						target={item.url.startsWith("mailto:") ? undefined : "_blank"}
						rel="noreferrer noopener"
						aria-label={item.title}
						title={item.title}
						className={`flex-center rounded-full border border-line bg-glass text-mist transition-all duration-300 ease-out-expo hover:-translate-y-0.5 hover:border-accent-400/50 hover:text-accent-400 ${
							isSmall ? "h-9 w-9 text-sm" : "h-11 w-11 text-base"
						}`}
					>
						{item.icon}
					</a>
				</li>
			))}
		</ul>
	);
}
