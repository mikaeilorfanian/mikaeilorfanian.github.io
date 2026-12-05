---
title: Writing and Publishing Posts
description: A quick reference for frontmatter fields, drafts, tags, and deploying updates to GitHub Pages.
pubDate: 2026-12-04
tags:
  - guide
  - markdown
  - github-pages
---

Adding a new post to **Unc Knowledge** only takes a single Markdown file inside `src/content/blog/`.

## Frontmatter reference

Every post starts with YAML frontmatter:

```yaml
---
title: Your Post Title
description: One-sentence summary shown on cards, RSS, and social previews.
pubDate: 2026-12-05
updatedDate: 2026-12-06 # optional
tags:
  - engineering
  - notes
draft: false # optional; set true to hide in production
---
```

The filename becomes the URL slug. For example, `src/content/blog/my-first-note.md` publishes to `/blog/my-first-note/`.

## Working with drafts

If you set `draft: true` in a post's frontmatter:

1. It **appears locally** during `npm run dev` with a `DRAFT` badge so you can proofread it.
2. It is **automatically excluded** from production builds (`npm run build`), the RSS feed, tags, archive, and search index.

## Publishing to GitHub Pages

Once your repository `mikaeilorfanian.github.io` has GitHub Pages enabled with **Source: GitHub Actions**, publishing is just:

```bash
git add .
git commit -m "Add new post"
git push
```

GitHub Actions runs `npm run build` (Astro + Pagefind) and deploys the updated site to `https://mikaeilorfanian.github.io` in under a minute.
