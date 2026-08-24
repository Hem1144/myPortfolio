/**
 * Skills, AI-first.
 *
 * Plain data only (no JSX) so the CV generator can import this file directly.
 * `core: true` skills get the filled/accent chip on the site and lead each
 * category line on the CV.
 *
 * TODO(hemlal): prune anything here you would not want to be interviewed on.
 * A shorter, honest list beats a long one every time.
 */

export const SKILL_GROUPS = [
	{
		id: "ml",
		category: "AI & Machine Learning",
		blurb: "Framing the problem, training the model, and noticing when the metric is lying to you.",
		accent: "emerald",
		items: [
			{ name: "Python", core: true },
			{ name: "PyTorch", core: true },
			{ name: "TensorFlow", core: true },
			{ name: "scikit-learn", core: true },
			{ name: "Keras" },
			{ name: "NumPy" },
			{ name: "Pandas" },
			{ name: "XGBoost" },
			{ name: "Feature Engineering" },
			{ name: "Model Evaluation" }
		]
	},
	{
		id: "dl",
		category: "Deep Learning",
		blurb: "Architectures past the tutorial: what to reach for, and what it costs to train.",
		accent: "cyan",
		items: [
			{ name: "Neural Networks", core: true },
			{ name: "CNNs", core: true },
			{ name: "Transformers", core: true },
			{ name: "NLP", core: true },
			{ name: "RNNs & LSTMs" },
			{ name: "Computer Vision" },
			{ name: "Transfer Learning" },
			{ name: "Fine-tuning (LoRA / PEFT)" },
			{ name: "OpenCV" },
			{ name: "Hugging Face" }
		]
	},
	{
		id: "agentic",
		category: "Generative & Agentic AI",
		blurb: "LLM systems that plan, call tools, retrieve context and stay inside their guardrails.",
		accent: "violet",
		items: [
			{ name: "LLM Integration", core: true },
			{ name: "RAG Pipelines", core: true },
			{ name: "LangChain", core: true },
			{ name: "Multi-Agent Orchestration", core: true },
			{ name: "LangGraph" },
			{ name: "Claude & GPT APIs" },
			{ name: "Tool / Function Calling" },
			{ name: "MCP (Model Context Protocol)" },
			{ name: "Vector Databases" },
			{ name: "Prompt Engineering" },
			{ name: "Embeddings" },
			{ name: "Evals & Guardrails" }
		]
	},
	{
		id: "mlops",
		category: "MLOps & Deployment",
		blurb: "The unglamorous half: serving, versioning, monitoring, reproducing last week's run.",
		accent: "amber",
		items: [
			{ name: "FastAPI", core: true },
			{ name: "Docker", core: true },
			{ name: "Model Serving", core: true },
			{ name: "MLflow" },
			{ name: "AWS" },
			{ name: "CI/CD" },
			{ name: "GitHub Actions" },
			{ name: "Linux" },
			{ name: "Monitoring & Logging" }
		]
	},
	{
		id: "fullstack",
		category: "Full-Stack Engineering",
		blurb: "Three years of shipping product — the reason my models end up in front of users.",
		accent: "sky",
		items: [
			{ name: "React", core: true },
			{ name: "Next.js", core: true },
			{ name: "Node.js", core: true },
			{ name: "TypeScript", core: true },
			{ name: "JavaScript" },
			{ name: "Express" },
			{ name: "Redux" },
			{ name: "REST & GraphQL" },
			{ name: "Tailwind CSS" },
			{ name: "HTML & CSS" }
		]
	},
	{
		id: "data",
		category: "Data & Storage",
		blurb: "Relational, document and vector — picking the right one is most of the battle.",
		accent: "rose",
		items: [
			{ name: "PostgreSQL", core: true },
			{ name: "MySQL", core: true },
			{ name: "MongoDB", core: true },
			{ name: "FAISS / Chroma", core: true },
			{ name: "pgvector" },
			{ name: "Redis" },
			{ name: "Prisma" },
			{ name: "SQL & Data Modelling" }
		]
	}
];

/** Flat, ordered skill list used by the CV generator's "Technical Skills" block. */
export const CV_SKILLS = SKILL_GROUPS.map((group) => ({
	category: group.category,
	names: [
		...group.items.filter((i) => i.core).map((i) => i.name),
		...group.items.filter((i) => !i.core).map((i) => i.name)
	]
}));
