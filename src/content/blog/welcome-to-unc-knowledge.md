---
title: Welcome to Unc Knowledge
description: First post on Unc Knowledge — what this blog is about and how the site is set up.
pubDate: 2026-12-05
tags:
  - meta
  - astro
  - web
---

Welcome to **Unc Knowledge** — a fast, minimalist static blog hosted for free on GitHub Pages.

## Why keep it minimalist?

Good technical writing shouldn't fight with popups, heavy JavaScript bundles, or cluttered sidebars. Everything here compiles to static HTML and CSS, loads instantly, and respects your light or dark theme preference.

> Write in plain Markdown, push to GitHub, and let the workflow handle the rest.

## Code syntax highlighting

Code blocks are highlighted at build time with Shiki and automatically adapt when you toggle dark mode. Every block also includes a one-click **Copy** button in the top-right corner:

```ts
interface Lesson {
  topic: string;
  takeaway: string;
}

export function shareWisdom(lesson: Lesson): string {
  return `[${lesson.topic}] ${lesson.takeaway}`;
}

console.log(
  shareWisdom({
    topic: 'Systems',
    takeaway: 'Keep the simple things simple.',
  })
);
```

### Shell snippets work too

```bash
# Start the local dev server
npm run dev

# Build static output + Pagefind search index
npm run build
```

## Built-in features

- **Dark mode** with system-preference detection and persistent toggle
- **Full-text search** powered by Pagefind (press `/` anywhere to jump to search)
- **Tags & Archive** views to browse posts by topic or year
- **RSS feed & Sitemap** generated automatically on every build
- **Draft posts** visible locally while hidden in production
