/**
 * Projects. Shared by the Projects section and the generated CV.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * IMPORTANT — `template: true` entries are SCAFFOLDING, not real work.
 *
 * They render on the site with a visible amber "Template" badge and are marked
 * as placeholders in the CV, so nothing untrue can ship by accident. Replace the
 * copy with your own MSc / personal AI projects and delete the `template` flag.
 * If you would rather they disappear entirely for now, set
 * SHOW_TEMPLATE_PROJECTS = false below.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SHOW_TEMPLATE_PROJECTS = true;

export const PROJECT_CATEGORIES = ["All", "AI / ML", "Full-Stack"];

export const PROJECTS = [
	// ── AI / ML ───────────────────────────────────────────────────────────────
	{
		id: "rag-assistant",
		title: "RAG Knowledge Assistant",
		category: "AI / ML",
		template: true,
		year: "2026",
		summary:
			"TEMPLATE — replace with your own project. A retrieval-augmented assistant that answers questions over a private document corpus with cited sources.",
		bullets: [
			"Chunking, embedding and indexing pipeline over a private document set.",
			"Hybrid semantic + keyword retrieval with a re-ranking pass before generation.",
			"Answers grounded in retrieved context with inline source citations.",
			"Served behind a FastAPI endpoint with a streaming React front end."
		],
		stack: ["Python", "LangChain", "FAISS", "FastAPI", "React", "Claude API"],
		liveUrl: "",
		repoUrl: "",
		image: ""
	},
	{
		id: "agentic-workflow",
		title: "Agentic Research Workflow",
		category: "AI / ML",
		template: true,
		year: "2026",
		summary:
			"TEMPLATE — replace with your own project. A multi-agent system that plans a research task, calls tools, and produces a reviewed written brief.",
		bullets: [
			"Planner / researcher / critic agents coordinated as an explicit state graph.",
			"Tool calling for web search, code execution and structured data lookup.",
			"Per-step evals and retry logic so a single bad tool call cannot derail a run.",
			"Full run traces persisted for debugging and cost tracking."
		],
		stack: ["Python", "LangGraph", "Tool Calling", "MCP", "PostgreSQL"],
		liveUrl: "",
		repoUrl: "",
		image: ""
	},
	{
		id: "vision-classifier",
		title: "Deep Learning Image Classifier",
		category: "AI / ML",
		template: true,
		year: "2025",
		summary:
			"TEMPLATE — replace with your own project. A convolutional classifier fine-tuned from a pretrained backbone, with a documented evaluation story.",
		bullets: [
			"Transfer learning from a pretrained CNN backbone with staged unfreezing.",
			"Augmentation and class-balancing to handle a long-tailed training set.",
			"Evaluation beyond accuracy: confusion matrix, per-class recall, error review.",
			"Exported to an inference API with batched prediction."
		],
		stack: ["PyTorch", "OpenCV", "NumPy", "Docker", "FastAPI"],
		liveUrl: "",
		repoUrl: "",
		image: ""
	},

	// ── Full-Stack (real, shipped work) ───────────────────────────────────────
	{
		id: "twopangre",
		title: "२Pangre — E-Commerce Platform",
		category: "Full-Stack",
		template: false,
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
		id: "cocktaildb",
		title: "TheCocktailDB",
		category: "Full-Stack",
		template: false,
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
	},
	{
		id: "blogapp",
		title: "BlogApp",
		category: "Full-Stack",
		template: false,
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
		id: "portfolio",
		title: "Portfolio Website",
		category: "Full-Stack",
		template: false,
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
		repoUrl: "https://github.com/Hem1144",
		image: "/screenshot.webp"
	}
];

/** Projects actually rendered, honouring the template toggle above. */
export const VISIBLE_PROJECTS = PROJECTS.filter(
	(project) => SHOW_TEMPLATE_PROJECTS || !project.template
);
