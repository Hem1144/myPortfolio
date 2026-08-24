import { BsLinkedin, BsGithub, BsEnvelopeFill } from "react-icons/bs";
import { PROFILE } from "./profile.mjs";

export const SOCIAL_MEDIA = [
	{
		id: "linkedin",
		label: "LinkedIn",
		icon: <BsLinkedin />,
		title: "Visit LinkedIn profile",
		url: PROFILE.linkedin
	},
	{
		id: "github",
		label: "GitHub",
		icon: <BsGithub />,
		title: "Visit GitHub profile",
		url: PROFILE.github
	},
	{
		id: "mail",
		label: "Email",
		icon: <BsEnvelopeFill />,
		title: "Send me an email",
		url: `mailto:${PROFILE.email}`
	}
];
