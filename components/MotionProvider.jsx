"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/**
 * Single Framer Motion feature bundle for the whole tree.
 * Every animated component uses the lightweight `m` primitives, which need
 * exactly one LazyMotion ancestor — this one, mounted in the root layout.
 */
export function MotionProvider({ children }) {
	return <LazyMotion features={domAnimation}>{children}</LazyMotion>;
}
