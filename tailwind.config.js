/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		"./app/**/*.{js,ts,jsx,tsx}",
		"./pages/**/*.{js,ts,jsx,tsx}",
		"./components/**/*.{js,ts,jsx,tsx}",
		"./constants/**/*.{js,mjs,ts,jsx,tsx}"
	],
	darkMode: "class",
	theme: {
		extend: {
			fontFamily: {
				sans: [
					"ui-sans-serif",
					"system-ui",
					"-apple-system",
					"Segoe UI",
					"Roboto",
					"Helvetica Neue",
					"Arial",
					"sans-serif"
				],
				mono: [
					"ui-monospace",
					"SFMono-Regular",
					"Menlo",
					"Consolas",
					"Liberation Mono",
					"monospace"
				]
			},
			colors: {
				/* Base surfaces — deep ink, not pure black, so glass edges read. */
				ink: {
					950: "#05070D",
					900: "#080C16",
					850: "#0C111D",
					800: "#111827",
					700: "#1A2333",
					600: "#243044"
				},
				/* Text ramp */
				mist: {
					bright: "#E8EEF6",
					DEFAULT: "#A3B0C2",
					dim: "#6B7A90"
				},
				/* Primary accent — emerald, carried over from the original brand green. */
				accent: {
					50: "#ECFDF5",
					200: "#A7F3D0",
					300: "#6EE7B7",
					400: "#34D399",
					DEFAULT: "#34D399",
					500: "#10B981",
					600: "#059669",
					700: "#047857"
				},
				/* Category accents used by the Skills grid. */
				cyanic: "#22D3EE",
				violetic: "#A78BFA",
				amberic: "#FBBF24",
				skyic: "#38BDF8",
				rosic: "#FB7185",

				/* Hairlines and frosted surfaces.
				   Declared in the main palette (not borderColor/backgroundColor)
				   so border-, bg-, text- and gradient utilities all resolve. */
				line: {
					DEFAULT: "rgba(255, 255, 255, 0.08)",
					strong: "rgba(255, 255, 255, 0.16)"
				},
				glass: {
					DEFAULT: "rgba(255, 255, 255, 0.03)",
					strong: "rgba(255, 255, 255, 0.06)"
				}
			},
			boxShadow: {
				glow: "0 0 0 1px rgba(52, 211, 153, 0.20), 0 8px 40px -12px rgba(52, 211, 153, 0.35)",
				lift: "0 24px 60px -24px rgba(0, 0, 0, 0.75)",
				inset: "inset 0 1px 0 0 rgba(255, 255, 255, 0.06)"
			},
			keyframes: {
				"fade-up": {
					from: { opacity: "0", transform: "translateY(24px)" },
					to: { opacity: "1", transform: "translateY(0)" }
				},
				float: {
					"0%, 100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(-14px)" }
				},
				"pulse-ring": {
					"0%": { transform: "scale(0.9)", opacity: "0.7" },
					"70%": { transform: "scale(1.6)", opacity: "0" },
					"100%": { transform: "scale(1.6)", opacity: "0" }
				},
				"gradient-pan": {
					"0%, 100%": { backgroundPosition: "0% 50%" },
					"50%": { backgroundPosition: "100% 50%" }
				},
				marquee: {
					from: { transform: "translateX(0)" },
					to: { transform: "translateX(-50%)" }
				},
				caret: {
					"0%, 45%": { opacity: "1" },
					"50%, 95%": { opacity: "0" }
				}
			},
			animation: {
				"fade-up": "fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both",
				float: "float 7s ease-in-out infinite",
				"pulse-ring": "pulse-ring 2.4s cubic-bezier(0.24, 0, 0.38, 1) infinite",
				"gradient-pan": "gradient-pan 8s ease infinite",
				marquee: "marquee 38s linear infinite",
				caret: "caret 1.1s step-end infinite"
			},
			transitionTimingFunction: {
				"out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
				"out-back": "cubic-bezier(0.18, 0.89, 0.32, 1.28)"
			},
			transitionDuration: {
				DEFAULT: "300ms"
			},
			maxWidth: {
				prose: "68ch"
			}
		}
	},
	plugins: [
		function ({ addUtilities }) {
			addUtilities({
				".flex-center": {
					display: "flex",
					"align-items": "center",
					"justify-content": "center"
				}
			});
		}
	]
};
