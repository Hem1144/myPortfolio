/**
 * Education history. Shared by the About section and the generated CV.
 * Newest first. `featured: true` gets the highlighted treatment on the site.
 */

export const EDUCATION = [
	{
		institution: "University of East London",
		degree: "MSc Artificial Intelligence",
		short: "MSc Artificial Intelligence",
		start: "May 2025",
		end: "May 2026",
		location: "London, United Kingdom",
		featured: true,
		result: "",
		// TODO(hemlal): trim this to the modules you actually took at UEL.
		modules: [
			"Machine Learning",
			"Deep Learning & Neural Networks",
			"Natural Language Processing",
			"Computer Vision",
			"Big Data & Data Engineering",
			"AI Ethics & Governance",
			"MSc Research Project"
		]
	},
	{
		institution: "Tribhuvan University — Patan Multiple Campus",
		degree: "BSc in Computer Science and Information Technology (BSc.CSIT)",
		short: "BSc.CSIT",
		start: "Nov 2018",
		end: "Sep 2023",
		location: "Lalitpur, Nepal",
		featured: false,
		result: "75%",
		modules: []
	},
	{
		institution: "Pentagon International College",
		degree: "Higher Secondary (+2), Science",
		short: "Intermediate — Science",
		start: "2016",
		end: "2018",
		location: "Kathmandu, Nepal",
		featured: false,
		result: "",
		modules: []
	}
];
