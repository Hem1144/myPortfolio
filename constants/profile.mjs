/**
 * Single source of truth for identity + contact details.
 * The website (app/sections/*) and the generated CV
 * (scripts/generate-resume.mjs -> public/HemlalDulal_Resume.pdf)
 * both read from this file, so the two can never drift apart.
 */

export const PROFILE = {
	name: "Hemlal Dulal",
	// Shown in the hero, the <title> and the CV header.
	title: "AI Engineer & Full-Stack Developer",
	// Rotating words under the hero headline.
	roles: [
		"design, train and ship machine learning models",
		"build RAG pipelines and agentic AI systems",
		"engineer production web apps end to end",
		"turn research notebooks into real products"
	],
	tagline:
		"MSc Artificial Intelligence graduate with three years of professional software engineering. I build AI systems that actually reach production — models, agents and the full-stack products around them.",
	summary:
		"AI Engineer and Full-Stack Developer with an MSc in Artificial Intelligence (University of East London) and three years of professional engineering experience across React, Node.js, Python and MySQL. I work across the whole lifecycle: framing the problem, training and evaluating models, wrapping them in APIs, and shipping the interface people actually use. Particular interest in deep learning, retrieval-augmented generation and agentic AI systems.",

	// TODO(hemlal): update if you have relocated for / after the MSc.
	location: "Lalitpur, Nepal",
	locationNote: "Open to remote, hybrid and relocation",

	email: "hemlaldulal7@gmail.com",
	phone: "+977-9860471144",
	website: "https://hemlal-dulal-portfolio.vercel.app",
	linkedin: "https://www.linkedin.com/in/hemlaldulal/",
	linkedinLabel: "linkedin.com/in/hemlaldulal",
	github: "https://github.com/Hem1144",
	githubLabel: "github.com/Hem1144",

	resumeFile: "/HemlalDulal_Resume.pdf",

	availability: {
		open: true,
		label: "Open to AI/ML & Full-Stack roles"
	}
};

/** Small proof-points rendered as a stat strip under the hero. */
export const HIGHLIGHTS = [
	{ value: "MSc", label: "Artificial Intelligence", sub: "Univ. of East London" },
	{ value: "3 yrs", label: "Professional engineering", sub: "React · Node · Python" },
	{ value: "BSc", label: "Computer Science & IT", sub: "Tribhuvan University" },
	{ value: "5+", label: "Certifications", sub: "Full Stack Open, SQL, Cloud" }
];
