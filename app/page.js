import {
	HeroSection,
	AboutSection,
	SkillsSection,
	ProjectsSection,
	ContactSection
} from "app/sections";

export default function Page() {
	return (
		<main id="main" className="container-md">
			<HeroSection />
			<AboutSection />
			<SkillsSection />
			<ProjectsSection />
			<ContactSection />
		</main>
	);
}
