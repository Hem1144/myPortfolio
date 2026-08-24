# Hemlal Dulal — Portfolio

Personal portfolio for **Hemlal Dulal**, AI Engineer & Full-Stack Developer.
Built with Next.js 13 (App Router), Tailwind CSS and Framer Motion.

## One content layer, two outputs

All CV-relevant content lives in `constants/` as plain-data `.mjs` modules with
no imports. Both the website and the PDF CV generator read the same files, so
the two can never drift apart.

```
constants/profile.mjs         name, title, summary, contact, availability
constants/experience.mjs      work history
constants/education.mjs       degrees (MSc AI — University of East London)
constants/skills.mjs          AI/ML, deep learning, agentic AI, full-stack, data
constants/projects.mjs        projects (see the template flag below)
constants/certifications.mjs  certificates and awards
```

Edit the data, then regenerate the PDF:

```bash
npm run resume     # -> public/HemlalDulal_Resume.pdf
```

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run lint
npm run format
```

## Placeholder projects

`constants/projects.mjs` ships three **template** AI projects (RAG assistant,
agentic workflow, deep learning classifier) as scaffolding. They are deliberately
impossible to miss:

- on the site they carry an amber **"Template — replace"** badge;
- in the CV they are prefixed **"[TEMPLATE - REPLACE]"**;
- `npm run resume` prints a warning listing them.

Replace the copy with your real work and delete the `template: true` flag. To hide
them entirely, set `SHOW_TEMPLATE_PROJECTS = false` in the same file.

## Things to confirm before publishing

Search the codebase for `TODO(hemlal)` — each marks a fact only you can verify:

- your leaving date at GrowByData (currently assumed **Apr 2025**);
- your current location, if you relocated for the MSc;
- the actual modules you took at UEL;
- any skill listed that you would rather not be interviewed on.

## Structure

```
app/
  layout.js            root layout, metadata, motion provider
  page.js              composes the homepage sections
  sections/
    hero/              headline, availability, stats
    about/             experience + education timelines, certifications
    skills/            AI-first skill groups
    projects/          filterable project grid
    contact/           contact CTA
  download/            /download convenience route for the CV
components/            header, footer, nav, shared primitives (Reveal, SectionHeading)
constants/             the content layer described above
hooks/                 scroll-spy, scroll state
scripts/               generate-resume.mjs (PDF generator)
styles/                Tailwind layers and design tokens
```

## Notes

- The UI is intentionally dark-only; theme tokens live in `tailwind.config.js`.
- Animations respect `prefers-reduced-motion`.
- The CV PDF is single-column and text-only so applicant-tracking systems parse it.
