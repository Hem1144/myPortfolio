/**
 * Work history. Shared by the About section and the generated CV.
 * Keep the newest role first — both consumers render in array order.
 */

export const EXPERIENCE = [
	{
		company: "GrowByData",
		role: "Associate Software Engineer",
		// TODO(hemlal): confirm your actual leaving date — this assumes you
		// finished just before the MSc started in May 2025.
		start: "Feb 2024",
		end: "Apr 2025",
		location: "Kathmandu, Nepal",
		stack: ["React", "Redux", "Node.js", "Python", "MySQL", "MongoDB"],
		bullets: [
			"Built dynamic, interactive UI components in React.js for a large-scale marketing-intelligence platform, focusing on render performance and reusable component APIs.",
			"Implemented Redux for predictable state management across complex, data-heavy application flows.",
			"Designed and maintained MySQL schemas and queries for efficient storage and retrieval of large product and pricing datasets.",
			"Developed Node.js services and backend logic powering internal data and reporting endpoints.",
			"Worked with MongoDB for flexible, schema-light document storage alongside the relational stack.",
			"Applied big-data concepts to the ingestion and processing of large-scale e-commerce datasets — the work that led me into machine learning."
		]
	},
	{
		company: "TEJ Center",
		role: "Full-Stack Engineer",
		start: "Aug 2022",
		end: "Feb 2024",
		location: "Kathmandu, Nepal",
		stack: ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
		bullets: [
			"Delivered full-stack features across the MERN stack, from database modelling through to production UI.",
			"Practised rigorous pair programming and code review, building strong collaboration and debugging habits.",
			"Picked up project-management and estimation practice from senior engineers with decades of experience.",
			"Worked inside a structured SDLC with regular algorithm and system-design sessions."
		]
	},
	{
		company: "Deerwalk Training Center",
		role: "MERN Full-Stack Development — Intensive Training",
		start: "May 2022",
		end: "Aug 2022",
		location: "Kathmandu, Nepal",
		stack: ["JavaScript", "React", "Node.js", "MongoDB"],
		bullets: [
			"Completed an intensive full-stack programme covering JavaScript fundamentals, React, Node.js and MongoDB.",
			"Built and shipped several team projects under mentorship from working industry engineers."
		]
	}
];
