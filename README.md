# Kai-Zhi Yin — Academic Website

A bilingual (English / Chinese), dark-themed academic website built with Astro 5.
The site separates page layout from editable Markdown content.

## Requirements
- Node.js 20.3.0 or newer
- npm

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Astro, usually http://localhost:4321.

## Build and preview

```powershell
npm run build
npm run preview
```

The static website is generated in `dist/` and can be deployed to Cloudflare Pages or another static host.

## Editing content

- Homepage and page structure: `src/pages/`
- Shared navigation and language switch: `src/layouts/SiteLayout.astro`
- Research-interest descriptions: `src/pages/research/index.astro` and the research section in `src/pages/index.astro`
- Projects: add or edit Markdown files in `src/content/projects/`
- Notes: add Markdown files in `src/content/notes/`
- Visual style: `src/styles/global.css`
- Hero image: `public/images/hero.svg`

### Add a project

Create a `.md` file in `src/content/projects/` with frontmatter:

```yaml
---
title_en: 'Project title'
title_zh: '项目标题'
summary_en: 'A short English description.'
summary_zh: '简短的中文介绍。'
status_en: 'IN DEVELOPMENT'
status_zh: '开发中'
category: 'SCIENTIFIC COMPUTING'
draft: false
---

Write a longer project description here. Markdown is supported.
```

### Add a note

Create a `.md` file in `src/content/notes/`:

```yaml
---
title_en: 'Quantum Mechanics Notes'
title_zh: '量子力学笔记'
summary_en: 'Operator methods and propagators.'
summary_zh: '算符方法与传播子。'
category_en: 'QUANTUM THEORY'
category_zh: '量子理论'
draft: false
---

# Your note

Write Markdown here. Inline math can be written as `$H|\psi\rangle=E|\psi\rangle$`.
```

Set `draft: true` to keep a note or project off the public site. Set it to `false` when ready to publish.

## Notes on profile accuracy

The research profile distinguishes current research interests from completed publications. No publication records are invented. Add confirmed author lists, journal details, publication status, and DOI links only after verification.
