<div align="center">

# Quickfever Modern Magazine Theme for Blogger

**A clean, responsive editorial theme for Blogger (Blogspot).**  
Designed for technology publications, software reviews, tutorials, and guides with a dark frosted glass header, crisp white canvas, and built-in reader tools.

[![Blogger](https://img.shields.io/badge/Blogger-Layouts%20v3-orange.svg?style=flat-square&logo=blogger)](https://www.blogger.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](LICENSE)
[![Vanilla JS](https://img.shields.io/badge/JavaScript-Vanilla-yellow.svg?style=flat-square&logo=javascript)](https://developer.mozilla.org)
[![Responsive](https://img.shields.io/badge/Layout-Responsive-success.svg?style=flat-square)](#features)
[![JS Libraries](https://img.shields.io/badge/JS%20Libraries-Zero-brightgreen.svg?style=flat-square)](#tech-stack)

[Features](#features) • [Repository Structure](#repository-structure) • [Installation](#installation) • [Customization](#customizing-via-blogger-layout--theme-designer) • [Authoring Guide](#post-authoring-guide)

</div>

---
<img width="2370" height="1804" alt="Kiri 2026-12-23 at 10 52 38" src="https://github.com/user-attachments/assets/03fc1215-fb5a-4854-9349-e992a95d8210" />

## Overview

Quickfever pairs a **full-width dark frosted glass header** with a **pure white (`#ffffff`) editorial background** and a **crisp blue accent (`#0071e3`)**. It supports:
- A horizontal **Top 5 Ranked Stories** strip with automatic CSS counter numbering.
- A split **Articles Grid** (large featured story on the left, 2x2 grid on the right).
- A focused **Single Article View** with breadcrumbs, foldable sections, a sticky table of contents, framed hero imagery, share controls, related posts, and styled comments.
- Built-in **label, search, archive, and custom 404 pages** plus a clean **Blogger Layout Editor** view.

---

## Features

### Design & Navigation
- **Full-Width Dark Frosted Glass Header**: Edge-to-edge sticky top bar with blur translucency, dark glass hover dropdowns, a dark glass slide-out mobile drawer, and a flush reading progress bar on post pages.
- **Pure White Canvas & Hairline Cards**: Clean `#ffffff` page and footer background, subtle hairline borders, soft hover lift, and a neutral `#f0f2f5` frame for single-post hero screenshots.
- **Spotlight Search Modal**: Keyboard-accessible search dialog with live debounced suggestions powered by Blogger's JSON feed (`/feeds/posts/default?alt=json&q=...`), plus offline filtering in `preview.html`.
- **Interactive Dropdown Menus**: Build nested hover dropdowns right from Blogger Layout using an underscore prefix (e.g., `_Windows`).
- **Mobile Responsive**: Pure CSS Grid & Flexbox layout with zero jQuery or external JavaScript library dependencies.

### Reader Experience
- **Automatic Foldable H2 & H3 Headings**: Every `<h2>` and `<h3>` inside articles gets a left chevron toggle (nested `<h3>` sections collapse inside their parent `<h2>`) and an inline copy-link button with a `Copied` toast.
- **Expand All / Collapse All**: Quickly toggle all article sections from the inline bar or the table of contents header.
- **Sticky Table of Contents**: Automatically builds an **On this page** sidebar card from article headings, highlights the active section while scrolling, and auto-expands folded sections when jumped to.
- **Reading Time & Updated Date**: Calculates estimated reading time from post length and displays the last updated date alongside the publish date.
- **Copy-Code Buttons**: Wraps `<pre>` code blocks with a one-click copy button and visual confirmation.
- **Image Zoom Lightbox**: Click article images to view them in a full-screen dismissible overlay.
- **Floating Back-to-Top Button**: Appears as you scroll down long articles for quick navigation.

### SEO & Social Sharing
- **OpenGraph & Twitter/X Cards**: Complete meta tags (`og:title`, `og:description`, `og:image`, `og:url`, `og:type`, `twitter:card`, and more) for homepage, archive, label, search, and post views.
- **Structured Data**: Schema.org microdata combined with dynamically generated `Article` and `BreadcrumbList` JSON-LD scripts on single posts.
- **Breadcrumbs**: Displays `Home › Primary Label › Article Title` above post headlines.
- **Share Bar**: One-click buttons to copy the article link or share to X, Reddit, and Email.

### Blogger-Specific Polish
- **Related Posts Strip**: Fetches a 3-card related articles row from the post's primary label via Blogger's JSON feed (`/feeds/posts/default/-/:label?alt=json&max-results=4`).
- **Styled Comments Section**: Clean hairline comment cards designed to blend naturally with the article view.
- **Blogger Theme Designer Variables**: Exposes **Brand & Accent**, **Surfaces & Typography**, and **Header Glass** color groups right in Blogger's Theme Designer (`Customize`).
- **Native Archive, Label & Search Banners**: Clear contextual headers with quick links back to all articles.
- **Custom 404 Error Page**: Dedicated full-width `Page not found` view with an inline search bar and homepage link.
- **Clean Layout Editor**: Uses `<b:template-skin>` so the Blogger **Layout** dashboard displays a neat, non-overlapping widget grid.

---

## Repository Structure

```
├── theme.xml             # Complete Blogger Layouts Version 3 XML theme
├── preview.html          # Standalone interactive mockup (works offline in any browser)
├── studio.html           # Live Blogger XML preview studio UI
├── server.js             # Local Express server & mock Blogger JSON feed endpoints
├── blogger-renderer.js   # Server-side Blogger v3 XML renderer for live preview views
├── sample-data.js        # Sample posts, labels, and feed generator for previewing
├── package.json          # Scripts and dev-server dependencies for the preview studio
└── README.md             # Documentation and setup guide
```

---

## Installation

1. Download or clone this repository.
2. Open your **[Blogger Dashboard](https://www.blogger.com)**.
3. In the left sidebar, click **Theme**.
4. Next to **Customize**, click the dropdown arrow (**▾**) and select **Restore**.
5. Click **Upload** and select `theme.xml`.
6. Blogger will apply the template immediately.

### Previewing Locally

- **Quick static preview**: Open `preview.html` directly in any web browser (no server required).
- **Live XML preview studio**: Install dependencies with `npm install`, then run `npm run dev` to inspect live-rendered `theme.xml` views (homepage, single post, label, search, archive, 404, and Blogger Layout editor) at `http://localhost:3000`.

---

## Customizing via Blogger Layout & Theme Designer

### Theme Designer Colors (**Theme → Customize**)
Adjust core colors without editing XML:

| Group | Variable | Default | Purpose |
| :--- | :--- | :--- | :--- |
| **Brand & Accent** | `keycolor` / `primary.hover` | `#0071e3` / `#0077ed` | Links, active indicators, focus accents |
| **Surfaces & Typography** | `page.bg` / `card.surface` | `#ffffff` / `#ffffff` | Main page, footer, and card surfaces |
| **Surfaces & Typography** | `text.main` / `text.muted` | `#1d1d1f` / `#6e6e73` | Primary copy and metadata text |
| **Header Glass** | `header.bg` / `header.color` | `#161617` / `#f5f5f7` | Header glass fallback and link color |

### Layout Widgets (**Blogger Dashboard → Layout**)

1. **Main Navigation (`LinkList1`)**  
   Add top-level links (e.g., `Home`, `Software`, `Guides`, `Operating Systems`). Prefix sub-links with an underscore (`_`) to build a dropdown menu automatically:
   - `Operating Systems` → `/search/label/OS`
   - `_Windows` → `/search/label/Windows`
   - `_Linux` → `/search/label/Linux`
   - `_Android` → `/search/label/Android`

2. **Header Action Button (`LinkList99`)**  
   Customize the right-side header button title and URL (e.g., `Follow Us`, `Newsletter`, or `Subscribe`).

3. **Discover More Sidebar (`LinkList2`)**  
   Add curated topics or category links. Each item automatically renders with a right chevron arrow.

4. **Ranked Posts Row (`PopularPosts1`)**  
   Choose *All time*, *Last 30 days*, or *Last 7 days*. The top 5 posts display with bold rank numbers `1` through `5`.

---

## Post Authoring Guide

### Category Label & Breadcrumbs
Assign labels under **Post Settings → Labels**. The first label is used for breadcrumbs and for loading the **Related Articles** strip.

### Subtitle / Deck
Add an optional introductory summary beneath your post title:
```html
<p class="qf-single-deck">
  A practical guide to modern productivity workflows and software tools.
</p>
```

### Foldable Sections & Table of Contents
Just use standard `<h2>` and `<h3>` headings in your posts. Folding toggles, copy-link anchors, **Expand all / Collapse all** controls, and the sticky **On this page** sidebar TOC are generated automatically.

### Code Blocks
Wrap commands or snippets in `<pre><code>...</code></pre>` to automatically add a one-click **Copy** button.

### Hero Screenshot & Lightbox
Set a featured image or place your primary image at the top of the post. Single posts frame it inside a soft `#f0f2f5` rounded container, and clicking article images opens them in the zoom lightbox.

---

## Tech Stack

| Component | Implementation |
| :--- | :--- |
| **Platform** | Blogger Layouts Version 3 (`b:layoutsVersion='3'`) |
| **Styling** | Pure CSS (Grid, Flexbox, CSS Variables, `backdrop-filter`) |
| **Typography** | Inter via Google Fonts with system UI fallbacks |
| **Icons** | Inline SVG (zero extra icon requests) |
| **Scripts** | ES5-compatible Vanilla JavaScript (zero JS library dependencies) |
| **Rank Counter** | Pure CSS (`counter()`) |
| **SEO / Feeds** | OpenGraph, Twitter/X Cards, JSON-LD, Blogger JSON feeds |

---

## License

This project is open-source under the [MIT License](LICENSE).
