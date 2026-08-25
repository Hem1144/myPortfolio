/**
 * Projects. Shared by the Projects section and the generated CV.
 * Newest first — both consumers render in array order.
 */

export const PROJECTS = [
	{
		id: "portfolio",
		title: "Portfolio Website",
		category: "Full-Stack",
		year: "2026",
		summary:
			"This site — a Next.js portfolio whose content layer also generates the PDF CV, so the two can never drift apart.",
		bullets: [
			"Single content source in `constants/` feeding both the site and the CV generator.",
			"App Router, scroll-spy navigation and reduced-motion-aware animation.",
			"Accessible dark UI built with Tailwind and Framer Motion."
		],
		stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"],
		liveUrl: "https://hemlal-dulal-portfolio.vercel.app",
		repoUrl: "https://github.com/Hem1144/myPortfolio",
		image: "/screenshot.webp"
	},
	{
		id: "twopangre",
		title: "२Pangre — E-Commerce Platform",
		category: "Full-Stack",
		year: "2023",
		summary:
			"A full bike e-commerce platform with authenticated checkout, an admin dashboard and a complete REST API.",
		bullets: [
			"Login and signup backed by access-token / refresh-token authentication.",
			"Authorization and session-validation middleware protecting backend routes.",
			"Add-to-cart and ordering flow from product browse through to checkout.",
			"Full CRUD REST API plus an admin dashboard for catalogue management."
		],
		stack: ["React", "Redux", "Node.js", "Express", "MongoDB", "Styled Components"],
		liveUrl: "https://twopangre.onrender.com/",
		repoUrl: "",
		image: "/2pangre.png"
	},
	{
		id: "blogapp",
		title: "BlogApp",
		category: "Full-Stack",
		year: "2023",
		summary: "An end-to-end blogging platform with comments, likes and an automated test suite.",
		bullets: [
			"Commenting and liking features on top of an authenticated blog platform.",
			"Backend and integration tests written with Jest.",
			"Built as part of the University of Helsinki Full Stack Open programme."
		],
		stack: ["React", "Redux", "Node.js", "React Router", "MongoDB", "Jest"],
		liveUrl: "",
		repoUrl: "https://github.com/Hem1144/fullstackopen/tree/main/part5/bloglist-backend",
		image: ""
	},
	{
		id: "cocktaildb",
		title: "TheCocktailDB",
		category: "Full-Stack",
		year: "2023",
		summary:
			"A fast, responsive recipe browser built on a public API, with client-side search and filtering.",
		bullets: [
			"Search and filter across a large third-party recipe API.",
			"Global state with Redux and a fully responsive Tailwind layout."
		],
		stack: ["React", "Redux", "Tailwind CSS", "Netlify"],
		liveUrl: "https://dulal-cocktail.netlify.app/",
		repoUrl: "",
		image: "/cocktail.png"
	}
];

/** Filter options, derived so a new project category never needs a second edit. */
export const PROJECT_CATEGORIES = [
	"All",
	...Array.from(new Set(PROJECTS.map((project) => project.category)))
];
