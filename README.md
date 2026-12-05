<div align="center">

<img src="photo/logo.png" width="140" alt="RASHADOOZ ZONE logo">

# RASHADOOZ ZONE

**An Arabic-first news platform for programming, AI and gaming.**

Fast, zero-dependency and fully static. Built with vanilla HTML, CSS and JavaScript, and served from GitHub Pages.

[![Live site](https://img.shields.io/badge/live-omar--rashadooz.github.io-e10600?style=for-the-badge)](https://omar-rashadooz.github.io/rashadooz-zone.com/)
![HTML5](https://img.shields.io/badge/HTML5-000000?style=for-the-badge&logo=html5&logoColor=e10600)
![CSS3](https://img.shields.io/badge/CSS3-000000?style=for-the-badge&logo=css3&logoColor=e10600)
![JavaScript](https://img.shields.io/badge/JavaScript-000000?style=for-the-badge&logo=javascript&logoColor=e10600)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-000000?style=for-the-badge&logo=github&logoColor=e10600)

[Live Demo](https://omar-rashadooz.github.io/rashadooz-zone.com/) ·
[Instagram](https://www.instagram.com/rashadooz_zone) ·
[Discord](https://discord.gg/8DaZQyMmX)

</div>

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [How it works](#how-it-works)
- [Publishing a new post](#publishing-a-new-post)
- [Supported content formats](#supported-content-formats)
- [Running locally](#running-locally)
- [Deployment](#deployment)
- [Customization](#customization)
- [Roadmap](#roadmap)
- [Contact](#contact)

## Overview

RASHADOOZ ZONE is a content site with no backend, no build step and no framework. Every post is a plain image and a plain text or Markdown file, indexed by one small JavaScript list. Publishing a story takes three small steps and a `git push`.

The interface is right-to-left, designed for Arabic readers, and responsive from phones to wide desktops.

## Features

**Reading experience**

- Auto-rotating **hero slider** showing the five latest posts. It advances every 3 seconds with a progress bar on each tab. It pauses on hover, focus or touch, has a manual pause button, arrow controls and swipe gestures, and also supports click-to-jump.
- Responsive **card grid** that adapts from one column on phones to multiple columns on desktop.
- **Sidebar** with categories and post counts, most-liked posts and social links. On small screens the categories collapse into a scrollable chip bar.
- Dedicated post pages with cover image, reading time and related posts.
- Per-post **like button**, remembered in the visitor's browser.
- A small **Tic-Tac-Toe** mini-game (you vs. the computer) in the mobile side menu, with three difficulty levels: Normal, Hard and Impossible (minimax).

**Content pipeline**

- Built-in **file reader** for images (`png`, `jpg`, `jpeg`, `webp`) and articles (`txt`, `md`).
- Safe **Markdown renderer**: headings, bold, italic, lists, quotes, code blocks, tables, links and images. All input is escaped before conversion, so there is no raw HTML injection.
- Plain-text articles keep their paragraphs and line breaks, and URLs become clickable.
- Automatic RTL/LTR direction per paragraph, so mixed Arabic and English content reads correctly.

**Search**

- Instant full-text search across titles and article bodies.
- Arabic-aware normalization: diacritics are ignored, and alef, taa marbuta and yaa variants are unified.

**Quality**

- Mobile drawer navigation, keyboard focus styles and `prefers-reduced-motion` support.
- Sitemap and social-sharing metadata included.
- No dependencies, no tracking and no build tooling.

## Tech stack

| Layer | Choice |
|-------|--------|
| Markup | HTML5, semantic, RTL |
| Styling | Plain CSS with custom properties, Grid and Flexbox |
| Logic | Vanilla JavaScript (ES2020) |
| Typography | [Cairo](https://fonts.google.com/specimen/Cairo) (Bold and Black), self-hosted |
| Hosting | GitHub Pages |

Palette: black `#000000`, red `#e10600`, white `#ffffff`.

## Project structure

```text
.
├── index.html              # Home: slider, feed, categories, contact
├── post.html               # Single post page (post.html?id=N)
├── style.css               # All styling
├── script.js               # Home page logic: slider, filtering, search
├── post.js                 # Post page logic
├── posts.js                # Post index + shared UI helpers (header, aside, cards)
├── reader.js               # Image/article discovery and Markdown/TXT rendering
├── sitemap.xml             # Search engine sitemap
├── google619b0bc2ca0f6f28.html   # Search Console verification
├── Cairo-Bold.ttf          # Font
├── Cairo-Black.ttf         # Font
├── photo/
│   ├── logo.png            # Logo and favicon
│   └── photo_numN.png      # Cover image for post N (png / jpg / jpeg / webp)
└── articles/
    └── subject_numN.md     # Article for post N (.md preferred, .txt also supported)
```

## How it works

1. `posts.js` holds the list of posts (id, title, category, date, likes).
2. For every post, `reader.js` looks for `photo/photo_num<id>.<ext>` and `articles/subject_num<id>.<ext>`, trying each supported extension in order, and caches the result.
3. `script.js` renders the slider and cards, and keeps article text in memory for search.
4. `post.js` renders the full article, using the Markdown or plain-text renderer according to the file type.

Pages are static, so they can be hosted anywhere that serves files.

## Publishing a new post

**1. Add the image**

Upload the cover to the `photo/` folder as `photo_num19.png` (or `.jpg`, `.jpeg`, `.webp`).

**2. Add the article**

Upload the text to the `articles/` folder as `subject_num19.md` (or `.txt`).

**3. Register the post**

Add one line at the **top** of the list in `posts.js`:

```js
{ id: 19, title: "Post title", category: "games", date: "2026-12-06", likes: 50 },
```

| Field | Description |
|-------|-------------|
| `id` | Unique number. It must match the file names. |
| `title` | Headline shown on cards, the slider and the post page. |
| `category` | `programming` or `games`. |
| `date` | Publish date as `YYYY-MM-DD`. `YYYY-M-D` is also accepted. The slider shows the five newest dates. |
| `likes` | Starting like count. A small random offset is added per visit. |
| `img` | *Optional.* Custom image file name inside `photo/`, e.g. `"cover.jpg"`. |
| `file` | *Optional.* Custom article file name inside `articles/`, e.g. `"article.md"`. |

Commit and push. GitHub Pages usually updates within a minute or two. To help search engines pick the post up faster, add `post.html?id=19` to `sitemap.xml`.

## Supported content formats

| Content | Formats | Default file name |
|---------|---------|-------------------|
| Cover image | `png`, `jpg`, `jpeg`, `webp` | `photo/photo_num<id>.<ext>` |
| Article | `md` (preferred), `txt` | `articles/subject_num<id>.<ext>` |

If both `.md` and `.txt` versions of an article exist, the `.md` file is used. Markdown elements supported in `.md` articles (including nested lists):

````markdown
# Heading        ## Sub-heading
**bold**  *italic*  ~~strikethrough~~  `inline code`
- bullet list    1. numbered list    > quote    ---
[link](https://example.com)    ![image](picture.png)

```js
console.log("code block");
```

| Column | Column |
|--------|--------|
| Cell   | Cell   |
````

## Running locally

Articles are loaded with `fetch`, so the site must be served over HTTP. Opening `index.html` directly from disk will not work.

```bash
git clone https://github.com/omar-rashadooz/rashadooz-zone.com.git
cd rashadooz-zone.com
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment

1. Push the repository to GitHub.
2. Go to **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.

The site will be available at `https://<username>.github.io/<repository>/`.

## Customization

- **Colors:** edit the variables at the top of `style.css` (`--black`, `--red`, `--white`).
- **Categories:** add an entry to `CATS` in `posts.js` and use its key as the `category` of a post. Add a matching link to the navigation in `index.html` and `post.html`.
- **Slider length and speed:** change `byDate.slice(0, 5)` in `script.js` for the number of slides, and `MS` for the interval. Keep the `3s` duration in the `fill` animation in `style.css` in sync with it.

## Roadmap

- [ ] Post tags and tag pages
- [ ] Light theme toggle
- [ ] RSS feed
- [ ] Automatic sitemap generation
- [ ] English interface option

## Contact

- Email: [omarmrashad92@gmail.com](mailto:omarmrashad92@gmail.com)
- Discord: [Join the RASHADOOZ server](https://discord.gg/8DaZQyMmX)
- Instagram: [@rashadooz_zone](https://www.instagram.com/rashadooz_zone)

---

<div align="center">

© 2026 RASHADOOZ ZONE. All rights reserved.

</div>
