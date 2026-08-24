/**
 * Generates public/HemlalDulal_Resume.pdf from the SAME data the website reads
 * (constants/*.mjs). Run it after editing any of that content:
 *
 *     npm run resume
 *
 * The layout is deliberately single-column, text-based and free of tables or
 * graphics so that applicant-tracking systems can parse it cleanly.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import PDFDocument from "pdfkit";

import { PROFILE } from "../constants/profile.mjs";
import { EXPERIENCE } from "../constants/experience.mjs";
import { EDUCATION } from "../constants/education.mjs";
import { CV_SKILLS } from "../constants/skills.mjs";
import { VISIBLE_PROJECTS } from "../constants/projects.mjs";
import { CERTIFICATIONS } from "../constants/certifications.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUTPUT = path.join(ROOT, "public", "HemlalDulal_Resume.pdf");

/* ── Design tokens ──────────────────────────────────────────────────────── */
const INK = "#111827";
const MUTED = "#4B5563";
const ACCENT = "#047857";
const RULE = "#D6DCE5";

const MARGIN = 46;
const PAGE = { size: "A4", width: 595.28, height: 841.89 };
const CONTENT_W = PAGE.width - MARGIN * 2;
const BOTTOM = PAGE.height - MARGIN;

/**
 * PDFKit's built-in fonts encode WinAnsi (CP1252) only. Anything outside that
 * range — the Devanagari "२" in "२Pangre", for instance — would corrupt the
 * output, so map it down to a safe equivalent first.
 */
const REPLACEMENTS = {
	"२": "2",
	"–": "-",
	"—": "-",
	"·": "-",
	"’": "'",
	"‘": "'",
	"“": '"',
	"”": '"',
	"…": "..."
};

function clean(value) {
	return String(value ?? "")
		.replace(/[२–—·’‘“”…]/g, (char) => REPLACEMENTS[char])
		.replace(/[^\x20-\xFF\n]/g, "");
}

const doc = new PDFDocument({
	size: PAGE.size,
	margins: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN },
	info: {
		Title: `${PROFILE.name} - CV`,
		Author: PROFILE.name,
		Subject: PROFILE.title,
		Keywords: "AI Engineer, Machine Learning, Deep Learning, Agentic AI, Full-Stack Developer"
	}
});

doc.pipe(fs.createWriteStream(OUTPUT));

/* ── Layout helpers ─────────────────────────────────────────────────────── */

/** Start a new page if fewer than `needed` points remain. */
function ensureSpace(needed) {
	if (doc.y + needed > BOTTOM) doc.addPage();
}

function sectionTitle(label) {
	ensureSpace(58);
	doc.moveDown(0.6);

	doc
		.font("Helvetica-Bold")
		.fontSize(9.5)
		.fillColor(ACCENT)
		.text(clean(label).toUpperCase(), MARGIN, doc.y, {
			width: CONTENT_W,
			characterSpacing: 1.1
		});

	const y = doc.y + 3;
	doc
		.moveTo(MARGIN, y)
		.lineTo(MARGIN + CONTENT_W, y)
		.lineWidth(0.75)
		.strokeColor(RULE)
		.stroke();
	doc.y = y + 7;
}

/** Bold heading on the left, muted meta right-aligned on the same baseline. */
function headingRow(left, right) {
	const y = doc.y;

	doc
		.font("Helvetica-Bold")
		.fontSize(10.5)
		.fillColor(INK)
		.text(clean(left), MARGIN, y, { width: CONTENT_W * 0.7 });

	const leftBottom = doc.y;

	doc
		.font("Helvetica")
		.fontSize(9)
		.fillColor(MUTED)
		.text(clean(right), MARGIN, y, { width: CONTENT_W, align: "right" });

	doc.y = Math.max(leftBottom, doc.y);
}

function subtle(text, options = {}) {
	doc
		.font(options.italic ? "Helvetica-Oblique" : "Helvetica")
		.fontSize(options.size ?? 9.2)
		.fillColor(options.color ?? MUTED)
		.text(clean(text), MARGIN, doc.y, { width: CONTENT_W, ...options });
}

function bullets(items) {
	doc.font("Helvetica").fontSize(9.2).fillColor(INK);

	items.forEach((item) => {
		ensureSpace(26);
		doc.text(`• ${clean(item)}`, MARGIN + 8, doc.y, {
			width: CONTENT_W - 8,
			align: "left",
			lineGap: 1.2
		});
		doc.y += 1.5;
	});
}

/* ── Header ─────────────────────────────────────────────────────────────── */

doc.font("Helvetica-Bold").fontSize(23).fillColor(INK).text(clean(PROFILE.name), MARGIN, MARGIN, {
	width: CONTENT_W,
	characterSpacing: -0.3
});

doc.moveDown(0.2);
doc
	.font("Helvetica-Bold")
	.fontSize(11)
	.fillColor(ACCENT)
	.text(clean(PROFILE.title), { width: CONTENT_W });

doc.moveDown(0.45);

/* Contact line, with the URLs kept clickable. */
const contactY = doc.y;
const contactParts = [
	{ text: PROFILE.location },
	{ text: PROFILE.phone },
	{ text: PROFILE.email, link: `mailto:${PROFILE.email}` },
	{ text: PROFILE.linkedinLabel, link: PROFILE.linkedin },
	{ text: PROFILE.githubLabel, link: PROFILE.github },
	{ text: PROFILE.website.replace(/^https?:\/\//, ""), link: PROFILE.website }
];

doc.font("Helvetica").fontSize(8.6);

contactParts.forEach((part, index) => {
	const isLast = index === contactParts.length - 1;
	const options = { continued: !isLast, link: part.link ?? null, underline: false };

	doc.fillColor(part.link ? ACCENT : MUTED);

	if (index === 0) {
		doc.text(clean(part.text), MARGIN, contactY, { width: CONTENT_W, ...options });
	} else {
		doc.text(clean(part.text), options);
	}

	if (!isLast) {
		doc.fillColor("#9AA5B4").text("  |  ", { continued: true, link: null });
	}
});

doc.moveDown(0.55);
doc
	.moveTo(MARGIN, doc.y)
	.lineTo(MARGIN + CONTENT_W, doc.y)
	.lineWidth(1.1)
	.strokeColor(ACCENT)
	.stroke();
doc.y += 4;

/* ── Summary ────────────────────────────────────────────────────────────── */

sectionTitle("Professional Summary");
doc
	.font("Helvetica")
	.fontSize(9.4)
	.fillColor(INK)
	.text(clean(PROFILE.summary), MARGIN, doc.y, { width: CONTENT_W, align: "left", lineGap: 1 });

if (PROFILE.availability.open) {
	doc.moveDown(0.35);
	subtle(`Availability: ${PROFILE.availability.label}. ${PROFILE.locationNote}.`, { italic: true });
}

/* ── Skills ─────────────────────────────────────────────────────────────── */

sectionTitle("Technical Skills");

CV_SKILLS.forEach((group) => {
	ensureSpace(30);

	const y = doc.y;
	const labelWidth = 132;

	doc
		.font("Helvetica-Bold")
		.fontSize(9)
		.fillColor(ACCENT)
		.text(`${clean(group.category)}`, MARGIN, y, { width: labelWidth });

	const labelBottom = doc.y;

	doc
		.font("Helvetica")
		.fontSize(9)
		.fillColor(INK)
		.text(clean(group.names.join(", ")), MARGIN + labelWidth, y, {
			width: CONTENT_W - labelWidth,
			lineGap: 1
		});

	doc.y = Math.max(labelBottom, doc.y) + 3.5;
});

/* ── Education (MSc leads — it is the most recent and the pivot) ────────── */

sectionTitle("Education");

EDUCATION.forEach((item, index) => {
	ensureSpace(52);

	headingRow(item.degree, `${item.start} - ${item.end}`);
	subtle(`${item.institution}, ${item.location}${item.result ? ` — ${item.result}` : ""}`, {
		italic: true
	});

	if (item.modules.length > 0) {
		doc.moveDown(0.2);
		doc
			.font("Helvetica")
			.fontSize(9)
			.fillColor(INK)
			.text(`Key modules: ${clean(item.modules.join(", "))}`, MARGIN, doc.y, {
				width: CONTENT_W,
				lineGap: 1
			});
	}

	if (index < EDUCATION.length - 1) doc.moveDown(0.55);
});

/* ── Experience ─────────────────────────────────────────────────────────── */

sectionTitle("Professional Experience");

EXPERIENCE.forEach((job, index) => {
	ensureSpace(76);

	headingRow(`${job.role} — ${job.company}`, `${job.start} - ${job.end}`);
	subtle(`${job.location} | ${job.stack.join(", ")}`, { italic: true });
	doc.moveDown(0.15);
	bullets(job.bullets);

	if (index < EXPERIENCE.length - 1) doc.moveDown(0.4);
});

/* ── Projects ───────────────────────────────────────────────────────────── */

sectionTitle("Projects");

const templateProjects = VISIBLE_PROJECTS.filter((project) => project.template);

VISIBLE_PROJECTS.forEach((project, index) => {
	ensureSpace(72);

	const link = project.liveUrl || project.repoUrl;
	const label = project.template ? `[TEMPLATE - REPLACE] ${project.title}` : project.title;

	headingRow(label, `${project.category} | ${project.year}`);

	if (link) {
		doc
			.font("Helvetica")
			.fontSize(8.6)
			.fillColor(ACCENT)
			.text(clean(link.replace(/^https?:\/\//, "")), MARGIN, doc.y, {
				width: CONTENT_W,
				link,
				underline: false
			});
	}

	subtle(`Tech stack: ${project.stack.join(", ")}`, { italic: true });
	doc.moveDown(0.15);
	bullets(project.bullets.slice(0, 3));

	if (index < VISIBLE_PROJECTS.length - 1) doc.moveDown(0.35);
});

/* ── Certifications ─────────────────────────────────────────────────────── */

sectionTitle("Certifications & Awards");

doc.font("Helvetica").fontSize(9.2);

CERTIFICATIONS.forEach((cert) => {
	ensureSpace(20);

	doc.fillColor(INK).text(`• ${clean(cert.name)}`, MARGIN + 8, doc.y, {
		width: CONTENT_W - 8,
		continued: true
	});

	doc.fillColor(ACCENT).text("  (certificate)", { link: cert.url, underline: false });
	doc.y += 1.5;
});

doc.end();

/* ── Console report ─────────────────────────────────────────────────────── */

console.log(`✓ CV written to ${path.relative(ROOT, OUTPUT)}`);

if (templateProjects.length > 0) {
	console.warn(
		`\n⚠  ${templateProjects.length} placeholder project(s) are in the CV and marked ` +
			`"[TEMPLATE - REPLACE]":\n` +
			templateProjects.map((project) => `     - ${project.title}`).join("\n") +
			`\n   Edit constants/projects.mjs with your real work, then re-run \`npm run resume\`.` +
			`\n   To drop them entirely, set SHOW_TEMPLATE_PROJECTS = false and remove the entries.\n`
	);
}
