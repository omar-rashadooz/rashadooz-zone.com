# 🔴 RASHADOOZ ZONE

### Your Hub for Programming, Technology & Gaming

\<p align="center">
&#x20; \<img src="logo.png" alt="RASHADOOZ ZONE Logo" width="180">
\</p>

\<p align="center">
&#x20; \<strong>A modern Arabic platform for programming news, gaming updates, and technology content.\</strong>
\</p>

\<p align="center">
&#x20; \<a href="[https://omar-rashadooz.github.io/rashadooz-zone.com/](https://omar-rashadooz.github.io/rashadooz-zone.com/)">
&#x20;   🌐 Visit Website
&#x20; \</a>
&#x20; •
&#x20; \<a href="[https://github.com/omar-rashadooz/rashadooz-zone.com](https://github.com/omar-rashadooz/rashadooz-zone.com)">
&#x20;   💻 Source Code
&#x20; \</a>
&#x20; •
&#x20; \<a href="[https://www.instagram.com/rashadooz_zone](https://www.instagram.com/rashadooz_zone)">
&#x20;   📸 Instagram
&#x20; \</a>
&#x20; •
&#x20; \<a href="[https://discord.gg/8DaZQyMmX](https://discord.gg/8DaZQyMmX)">
&#x20;   💬 Discord
&#x20; \</a>
\</p>

---

## 📖 About The Project

**RASHADOOZ ZONE** is a lightweight, Arabic-focused website dedicated to programming, technology, and gaming news.

Built with pure HTML, CSS, and JavaScript, the platform provides a clean reading experience with an Arabic RTL interface, responsive layouts, and a simple file-based publishing system.

The project is designed to be easy to maintain, lightweight to host, and accessible directly through GitHub Pages.

### 🎯 Project Goals

- Deliver programming and gaming news in Arabic.
- Provide a clean and responsive reading experience.
- Make publishing new articles simple and straightforward.
- Keep the codebase lightweight without requiring a backend or database.

## ✨ Features

| Feature              | Description                                                                                |
| -------------------- | ------------------------------------------------------------------------------------------ |
| 📰 News Feed         | A social-media-inspired feed with article images and previews.                             |
| 💻 Programming       | Dedicated programming news section.                                                        |
| 🎮 Gaming            | Dedicated gaming news section.                                                             |
| 🔎 Smart Search      | Search through article titles and content.                                                 |
| 🇪🇬 Arabic Search   | Arabic text normalization, including hamza and taa marbuta handling and diacritic removal. |
| ❤️ Likes Counter     | Individual like counters for articles.                                                     |
| 📅 Publication Dates | Relative dates with month and year information.                                            |
| 🆕 Latest Articles   | Highlights the latest programming and gaming articles.                                     |
| 📱 Responsive UI     | Designed for mobile and desktop screens.                                                   |
| ↔️ RTL Support       | Right-to-left Arabic interface.                                                            |
| 🎨 Custom Design     | Minimal black, red, and white visual identity.                                             |
| 🔤 Cairo Typography  | Uses custom Cairo font files.                                                              |

## 🛠️ Technology Stack

\<p>   \<img src="[https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge\&logo=html5\&logoColor=white)" alt="HTML5">   \<img src="[https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge\&logo=css3\&logoColor=white)" alt="CSS3">   \<img src="[https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge\&logo=javascript\&logoColor=black)" alt="JavaScript">   \<img src="[https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge\&logo=githubpages\&logoColor=white)" alt="GitHub Pages"> \</p>

| Technology   | Purpose                                          |
| ------------ | ------------------------------------------------ |
| HTML5        | Website structure and content                    |
| CSS3         | Styling, layout, and responsive design           |
| JavaScript   | Search, navigation, news feed, and article logic |
| Fetch API    | Loading article content                          |
| GitHub Pages | Static website hosting                           |
| Cairo Font   | Arabic typography                                |

**Architecture:** Static front-end website. No backend server or database is required for deployment.

## 🚀 Getting Started

You can run RASHADOOZ ZONE locally in just a few steps.

### 1. Clone the Repository

```bash
git clone https://github.com/omar-rashadooz/rashadooz-zone.com.git
```

### 2. Enter the Project Directory

```bash
cd rashadooz-zone.com
```

### 3. Start a Local HTTP Server

The website uses the Fetch API to load article content, so opening `index.html` directly may not work correctly.

Run:

```bash
python3 -m http.server 8000
```

### 4. Open the Website

Visit:

```text
http://localhost:8000
```

That's it! The website should now be running locally.

## 📁 Project Structure

```text
rashadooz-zone.com/
│
├── .github/
│   └── workflows/       # GitHub Actions workflows
│
├── index.html           # Main website page
├── post.html            # Individual article page
│
├── style.css            # Website styling
├── script.js            # Main interface and feed logic
├── post.js              # Article page logic
├── posts.js             # Article database and shared functions
│
├── logo.png             # Website logo
│
├── Cairo-Bold.ttf       # Cairo Bold font
├── Cairo-Black.ttf      # Cairo Black font
│
├── photo_numN.png       # Article images
├── subject_numN.txt     # Article text content
│
├── sitemap.xml          # Search engine sitemap
├── google*.html         # Google verification file
│
└── README.md            # Project documentation
```

## 📝 Adding a New Article

One of the main advantages of RASHADOOZ ZONE is its simple publishing system.

You can publish a new article without modifying the website's core JavaScript logic.

### Step 1 — Add the Article Image

Upload an image using this naming format:

```text
photo_numN.png
```

Replace `N` with the article's unique ID.

### Step 2 — Add the Article Content

Create a text file:

```text
subject_numN.txt
```

Put your article content inside it.

### Step 3 — Register the Article

Open `posts.js` and add a new article object at the beginning of the articles list:

```javascript
{
    id: 19,
    title: "Your Article Title",
    category: "programming",
    date: "2026-12-04",
    likes: 120
},
```

### Article Properties

| Property   | Description                                              |
| ---------- | -------------------------------------------------------- |
| `id`       | Unique article ID matching the image and text filenames. |
| `title`    | Article title.                                           |
| `category` | `programming` or `games`.                                |
| `date`     | Publication date in `YYYY-MM-DD` format.                 |
| `likes`    | Initial like count.                                      |

**Important:** Keep the article ID consistent across the JavaScript entry, image filename, and text filename.

### Step 4 — Publish

Commit and push your changes to the `main` branch.

GitHub Pages will publish the updated website after its deployment process completes.

## 🌍 Deployment

RASHADOOZ ZONE is hosted using **GitHub Pages**.

To deploy your own version:

1. Fork or clone this repository.
2. Open your repository settings.
3. Navigate to **Pages**.
4. Select **Deploy from a branch**.
5. Choose the `main` branch.
6. Select `/ (root)` as the deployment directory.
7. Save your settings.

Your website will be published through GitHub Pages.

## 🎨 Design Philosophy

RASHADOOZ ZONE follows a simple visual identity:

- **Black:** A clean and modern foundation.
- **Red:** Highlights and visual emphasis.
- **White:** Readability and contrast.
- **Cairo:** Typography optimized for Arabic content.
- **RTL:** A natural reading experience for Arabic-speaking visitors.

The goal is to keep the interface simple, recognizable, and focused on content.

## 🔮 Future Improvements

Potential areas for future development:

- [ ] Advanced article filtering.
- [ ] Improved article recommendation system.
- [ ] Additional content categories.
- [ ] Enhanced accessibility.
- [ ] Further search improvements.
- [ ] More interactive community features.

## 🤝 Contributing

Contributions, suggestions, and bug reports are welcome.

If you want to improve the project:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your improvements.
5. Open a Pull Request.

Please keep contributions consistent with the project's lightweight architecture and existing design.

## 📬 Contact & Community

**Developer:** Omar Rashad

- 📧 Email: [omarmrashad92@gmail.com](mailto\:omarmrashad92@gmail.com)
- 🐙 GitHub: [@omar-rashadooz](https://github.com/omar-rashadooz)
- 📸 Instagram: [@rashadooz_zone](https://www.instagram.com/rashadooz_zone)
- 💬 Discord: [Join the Community](https://discord.gg/8DaZQyMmX)

## 📄 License

Please refer to the repository's license file for the applicable licensing terms.

---

\<p align="center">
&#x20; \<strong>RASHADOOZ ZONE\</strong>
&#x20; \<br>
&#x20; Built with passion for programming, technology, and gaming.
&#x20; \<br>\<br>
&#x20; © 2026 RASHADOOZ ZONE — All Rights Reserved.
\</p>

