# Unc Knowledge

Minimalist personal blog built with [Astro](https://astro.build) and deployed for free on GitHub Pages at `https://mikaeilorfanian.github.io`.

## Features

- Minimalist responsive typography with light & dark mode (system-aware + persistent toggle)
- Syntax highlighting via Shiki (dual light/dark themes) + one-click Copy buttons
- Full-text client-side search powered by [Pagefind](https://pagefind.app/) (shortcut: press `/`)
- Auto-calculated reading time & Table of Contents per post
- Tags index, filtered tag pages, paginated blog feed, and yearly archive
- Draft post support (`draft: true` shows locally in dev, hidden in production builds)
- RSS feed (`/rss.xml`), XML sitemap (`/sitemap-index.xml`), and SEO/Open Graph meta tags
- About & Projects pages

## Local Development

```bash
# Install dependencies
npm install

# Start dev server (includes draft posts)
npm run dev

# Build production site + Pagefind search index
npm run build

# Preview production build (including working search)
npm run preview
```

## Writing a New Post

Create a `.md` file in `src/content/blog/`:

```markdown
---
title: My Post Title
description: Short summary of the post.
pubDate: 2026-12-05
tags:
  - topic
draft: false
---

Write your post in Markdown here.
```

## Publishing to GitHub Pages

1. Create a public GitHub repository named **`mikaeilorfanian.github.io`**:
   ```bash
   gh repo create mikaeilorfanian.github.io --public --source=. --remote=origin --push
   ```
   *(Or create it on github.com and push `main` to `origin`.)*
2. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes to `https://mikaeilorfanian.github.io`.
