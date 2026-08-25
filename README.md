# Hemlal Dulal — Portfolio

Personal portfolio for **Hemlal Dulal**, AI Engineer & Full-Stack Developer.
Built with Next.js 13 (App Router), Tailwind CSS and Framer Motion.

Live at <https://hemlal-dulal-portfolio.vercel.app>

## One content layer, two outputs

All CV-relevant content lives in `constants/` as plain-data `.mjs` modules with
no imports. Both the website and the PDF CV generator read the same files, so
the two can never drift apart.

```
constants/profile.mjs         name, title, summary, contact, availability
constants/experience.mjs      work history
constants/education.mjs       degrees
constants/skills.mjs          AI/ML, deep learning, agentic AI, full-stack, data
constants/projects.mjs        projects
constants/certifications.mjs  certificates and awards
```

Edit the data, then regenerate the PDF:

```bash
npm run resume     # -> public/HemlalDulal_Resume.pdf
```

The PDF embeds a creation timestamp, so every run produces a byte-different file
even when the content has not changed. Compare the extracted text, not the file
hash, before committing.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run format
```

Node 24 is required — see the `engines` field in `package.json`.

## Structure

```
app/
  layout.js            root layout, metadata, motion provider
  page.js              composes the homepage sections
  sections/
    hero/              headline, availability, key facts
    about/             experience + education timelines, certifications
    skills/            AI-first skill groups
    projects/          project grid
    contact/           contact details
  download/            /download convenience route for the CV
components/            header, footer, nav, shared primitives
constants/             the content layer described above
hooks/                 scroll-spy, scroll state
scripts/               generate-resume.mjs
styles/                Tailwind layers and design tokens
```

## Notes

- The UI is dark-only; theme tokens live in `tailwind.config.js`.
- Animations respect `prefers-reduced-motion`.
- The CV PDF is single-column and text-only so applicant-tracking systems parse it.
