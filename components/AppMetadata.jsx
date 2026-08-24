import { PROFILE } from "../constants/profile.mjs";

const author = PROFILE.name;
const url = PROFILE.website;

const description =
	"Hemlal Dulal — AI Engineer and Full-Stack Developer. MSc Artificial Intelligence (University of East London) with three years of professional engineering across React, Node.js and Python. Machine learning, deep learning, RAG and agentic AI systems, shipped to production.";

export const AppMetadata = {
	metadataBase: new URL(url),
	title: {
		default: `${author} — ${PROFILE.title}`,
		template: `%s | ${author}`
	},
	description,
	icons: {
		icon: "/favicon.png"
	},
	keywords: [
		"Hemlal Dulal",
		"AI Engineer",
		"Machine Learning Engineer",
		"Deep Learning",
		"Agentic AI",
		"Generative AI",
		"LLM Engineer",
		"RAG",
		"MSc Artificial Intelligence",
		"University of East London",
		"Full Stack Developer",
		"React developer",
		"Next.js",
		"Python",
		"Portfolio"
	],
	creator: author,
	authors: [{ name: author, url }],
	alternates: {
		canonical: url
	},
	openGraph: {
		title: `${author} — ${PROFILE.title}`,
		description,
		url,
		siteName: `${author} | Portfolio`,
		images: [
			{
				url: "https://res.cloudinary.com/dbfnqdw33/image/upload/w_1400,h_650,c_fill,q_100/ping3gv2knqi3tk3uh7m.jpg",
				width: 1200,
				height: 630,
				alt: `${author} — ${PROFILE.title}`
			}
		],
		locale: "en_US",
		type: "website"
	},
	twitter: {
		card: "summary_large_image",
		title: `${author} — ${PROFILE.title}`,
		description
	}
};
