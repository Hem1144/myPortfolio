/*
 * The shared content layer.
 *
 * `.mjs` files below are pure data with no imports, which lets BOTH the Next.js
 * app and the plain-Node CV generator (scripts/generate-resume.mjs) read the
 * exact same source. Edit the data once; the site and the PDF stay in step.
 */

export { SITE_STRINGS } from "./strings";
export { SITE_ROUTES } from "./routes.js";
export { MENU_OPTIONS } from "./menu.js";
export { SOCIAL_MEDIA } from "./social_media.js";
export { PROFILE, HIGHLIGHTS } from "./profile.mjs";
export { EXPERIENCE } from "./experience.mjs";
export { EDUCATION } from "./education.mjs";
export { SKILL_GROUPS, CV_SKILLS } from "./skills.mjs";
export { PROJECTS, VISIBLE_PROJECTS, PROJECT_CATEGORIES } from "./projects.mjs";
export { CERTIFICATIONS } from "./certifications.mjs";
