# RASHADOOZ ZONE 🔴

### Arabic Programming & Gaming News Platform

![RASHADOOZ ZONE](logo.png)

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/Hosted%20on-GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white)](https://pages.github.com/)

**RASHADOOZ ZONE** is an Arabic-focused website covering programming, technology, and gaming. It brings articles together in a lightweight news-feed interface, with dedicated categories, individual article pages, and Arabic-aware search.

<p align="center">
  <a href="https://omar-rashadooz.github.io/rashadooz-zone.com/">🌐 Visit Website</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/omar-rashadooz/rashadooz-zone.com">💻 Source Code</a>
</p>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Adding Articles](#-adding-a-new-article)
- [Search System](#-search-system)
- [Likes System](#-likes-system)
- [Deployment](#-deployment)
- [Implementation Notes](#-current-implementation-notes)
- [Contact](#-contact)
- [License](#-license)

---

## 📖 Overview

RASHADOOZ ZONE is a static website built using vanilla HTML, CSS, and JavaScript.

The project focuses on making programming and gaming content accessible to Arabic-speaking readers through a straightforward interface.

Instead of relying on a traditional backend or database, the website uses JavaScript and individual text files to manage and display articles.

### Main Sections

| Section | Description |
|---|---|
| Home | Main landing page and news feed |
| Programming | Programming and technology articles |
| Games | Gaming-related articles and news |
| Contact Us | Contact and community information |

---

## ✨ Features

### 📰 News Feed
A social-media-inspired article feed featuring article titles, images, publication dates, and content previews.

### 💻 Programming & Technology
A dedicated section for programming, software, operating systems, and technology topics.

### 🎮 Gaming
A separate category for gaming articles, franchises, updates, and related content.

### 🔎 Arabic-Aware Search
Search across article titles and article contents, with text normalization for Arabic and English.

### 📄 Individual Article Pages
Every article has its own URL using an article ID:

```text
post.html?id=1
```

### ❤️ Like Interaction
Visitors can interact with individual article like buttons. The current implementation stores their liked state locally in the browser.

### 📅 Publication Dates
Article dates are displayed using Arabic month names and relative week information.

### 🆕 Latest Articles
The homepage highlights the latest programming article and gaming article.

### 📱 Responsive Interface
A mobile-friendly layout designed for different screen sizes.

### ↔️ Arabic RTL Layout
Right-to-left presentation for a natural Arabic reading experience.

### 🎨 Custom Visual Identity
A simple visual system built around three main colors:

- Black
- Red
- White

### 🔤 Cairo Typography
Uses local Cairo font files for Arabic typography.

---

## 🛠️ Technology Stack

| Technology | Role |
|---|---|
| HTML5 | Page structure and semantic content |
| CSS3 | Visual design and responsive layouts |
| Vanilla JavaScript | Application logic and interactions |
| Fetch API | Loading article text files |
| Local Storage | Remembering locally liked articles |
| Session Storage | Maintaining displayed like-count values during a session |
| GitHub Pages | Static website hosting |

### No Framework Required

The current project does not require:

- React
- Vue
- Angular
- Node.js
- npm packages
- A database
- A backend server

The website runs using standard browser technologies.

---

## 🏗️ Architecture

The project uses a simple file-based content architecture.

```text
                 RASHADOOZ ZONE
                        |
             +----------+----------+
             |                     |
          index.html             post.html
             |                     |
          script.js              post.js
             |                     |
             +----------+----------+
                        |
                     posts.js
                        |
               +--------+--------+
               |                 |
           Article Data      Shared Logic
               |
       +-------+-------+
       |               |
   photo_numN.png   subject_numN.txt
       |               |
   Article Image    Article Content
```

### How It Works

1. `posts.js` defines the article records and shared functions.
2. `script.js` builds the homepage feed using the article data.
3. The Fetch API loads each article's text file.
4. Article images are loaded using their corresponding IDs.
5. Clicking an article opens `post.html` with its ID.
6. `post.js` handles the individual article page.

This keeps article content separate from the main application logic.

---

## 📁 Project Structure

```text
rashadooz-zone.com/
│
├── .github/
│   └── workflows/
│
├── index.html
├── post.html
│
├── style.css
├── script.js
├── post.js
├── posts.js
│
├── logo.png
│
├── Cairo-Bold.ttf
├── Cairo-Black.ttf
│
├── photo_num1.png
├── photo_num2.png
├── ...
│
├── subject_num1.txt
├── subject_num2.txt
├── ...
│
├── sitemap.xml
├── google619b0bc2ca0f6f28.html
│
└── README.md
```

### Core Files

| File | Responsibility |
|---|---|
| `index.html` | Homepage structure |
| `post.html` | Individual article structure |
| `style.css` | Website styling |
| `script.js` | Homepage feed, navigation, filtering, and search |
| `post.js` | Individual article functionality |
| `posts.js` | Article records and shared functions |
| `logo.png` | Website logo |
| `sitemap.xml` | Sitemap for search engines |

### Article Assets

Every article uses two files:

```text
photo_numN.png
subject_numN.txt
```

`N` represents the article ID.

For example:

```text
photo_num19.png
subject_num19.txt
```

---

## 🚀 Getting Started

### Requirements

You need:

- Git
- Python 3
- A modern web browser

No additional JavaScript dependencies are required.

### 1. Clone the Repository

```bash
git clone https://github.com/omar-rashadooz/rashadooz-zone.com.git
```

### 2. Enter the Project Directory

```bash
cd rashadooz-zone.com
```

### 3. Start a Local HTTP Server

The website uses the Fetch API to load external text files. Therefore, run it through a local HTTP server rather than opening `index.html` directly.

```bash
python3 -m http.server 8000
```

### 4. Open the Website

Navigate to:

```text
http://localhost:8000
```

You should now be able to browse the website locally.

To stop the server, press `CTRL + C` in your terminal.

---

## 📝 Adding a New Article

The article publishing system is file-based. You do not need to create a new HTML page for every article.

### Step 1 — Create the Article Image

Add an image to the repository:

```text
photo_num19.png
```

### Step 2 — Create the Article Content

Create a text file:

```text
subject_num19.txt
```

Write the full article inside this file.

The content is stored as plain text and loaded through JavaScript.

### Step 3 — Register the Article

Open `posts.js` and find the `posts` array. Add a new object using the same property names and structure as the existing entries. For example:

```javascript
{
    id: 19,
    title: "Your New Article Title",
    category: "programming",
    date: "2026-12-04",
    likes: 0
},
```

### Article Configuration

| Property | Type | Description |
|---|---|---|
| `id` | Number | Unique article identifier |
| `title` | String | Article title |
| `category` | String | `programming` or `games` |
| `date` | String | Publication date: `YYYY-MM-DD` |
| `likes` | Number | Initial displayed like value |

### Important Rules

- Every article must have a unique ID.
- The image and text filenames must use the same ID.
- The category must be exactly `programming` or `games`.
- Use a valid, zero-padded date such as `2026-12-04`.
- The article must be registered in `posts.js`.

### Step 4 — Publish Your Changes

```bash
git add .
git commit -m "Add new article"
git push origin main
```

After GitHub Pages deploys the new commit, the article should become available on the website.

---

## 🔎 Search System

The search implementation supports both Arabic and English text.

It searches through:

- Article titles
- Article text content

### Arabic Text Normalization

The search logic normalizes text before comparing it. Current normalization includes:

| Original Characters | Normalized Characters |
|---|---|
| `أ إ آ` | `ا` |
| `ة` | `ه` |
| `ى` | `ي` |
| Arabic diacritics | Removed |
| Uppercase English | Lowercase English |

For example, searches using different forms of Arabic letters can still match the corresponding article.

---

## ❤️ Likes System

The project implements its likes interaction entirely on the front end.

It uses:

- `localStorage` to remember which articles a visitor has liked.
- `sessionStorage` to maintain displayed base counts during a session.

**Important:** The current implementation does not use a backend database or globally synchronized counter. Likes are local to each visitor's browser and should not be interpreted as verified community-wide statistics.

---

## 🌍 Deployment

The website is designed to be hosted through GitHub Pages.

### Deployment Instructions

1. Open the repository on GitHub.
2. Go to **Settings**.
3. Open **Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select the `/ (root)` directory.
7. Save your configuration.

Your website will be available at:

```text
https://omar-rashadooz.github.io/rashadooz-zone.com/
```

---

## ⚙️ Current Implementation Notes

| Component | Current Behavior |
|---|---|
| Article storage | Individual `.txt` files |
| Article metadata | JavaScript array in `posts.js` |
| Images | Local PNG files |
| Search | Client-side JavaScript |
| Likes | Browser-local state |
| Hosting | GitHub Pages |
| Backend | Not implemented |
| Database | Not implemented |

The website is currently a static front-end project. Features requiring shared user data, account management, or server-side persistence would need additional infrastructure.

---

## 📬 Contact & Community

**Project:** RASHADOOZ ZONE  
**Developer:** Omar Rashad

- **GitHub:** [@omar-rashadooz](https://github.com/omar-rashadooz)
- **Email:** [omarmrashad92@gmail.com](mailto:omarmrashad92@gmail.com)
- **Instagram:** [@rashadooz_zone](https://www.instagram.com/rashadooz_zone)
- **Discord:** [Join the Community](https://discord.gg/8DaZQyMmX)
- **Website:** [RASHADOOZ ZONE](https://omar-rashadooz.github.io/rashadooz-zone.com/)

---

## 📄 License

No `LICENSE` file is currently listed in the repository. Please contact the repository owner before redistributing or reusing project code and assets.

---

<p align="center">
  <strong>RASHADOOZ ZONE</strong><br>
  <em>Programming. Technology. Gaming.</em><br><br>
  Built with passion by <strong>Omar Rashad</strong>.<br>
  © 2026 RASHADOOZ ZONE
</p>
