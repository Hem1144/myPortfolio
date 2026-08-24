"use client";

import { useRef } from "react";
import { m, useInView, useReducedMotion } from "framer-motion";

/**
 * Scroll-triggered entrance animation.
 *
 * Replaces the hand-rolled `style={{ transform: isInView ? ... }}` blocks that
 * were duplicated across every section, and honours `prefers-reduced-motion`
 * by rendering the final state immediately.
 */
export function Reveal({ children, delay = 0, y = 24, className = "", as = "div", ...rest }) {
	const ref = useRef(null);
	const isInView = useInView(ref, { once: true, margin: "-60px 0px" });
	const shouldReduceMotion = useReducedMotion();
	const Tag = m[as] || m.div;

	if (shouldReduceMotion) {
		const Plain = as;
		return (
			<Plain className={className} {...rest}>
				{children}
			</Plain>
		);
	}

	return (
		<Tag
			ref={ref}
			className={className}
			initial={{ opacity: 0, y }}
			animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
			transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
			{...rest}
		>
			{children}
		</Tag>
	);
}
