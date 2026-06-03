# Sean Takunda Kuwali — Portfolio

Personal portfolio built with React and Vite, deployed on GitHub Pages.

**Live site:** `https://YOUR_USERNAME.github.io/portfolio/`  
**Contact:** kuwalisean5@gmail.com  
**GitHub:** [Scaredtotherapy](https://github.com/Scaredtotherapy)

---

## Tech stack

| Layer     | Choice                          |
|-----------|---------------------------------|
| Framework | React 18                        |
| Bundler   | Vite 5                          |
| Hosting   | GitHub Pages via GitHub Actions |
| Fonts     | Bebas Neue, Syne, IBM Plex Mono |
| Styling   | Plain CSS with custom properties|

---

## Local development

```bash
# Install dependencies (run once)
npm install

# Start the dev server with hot reload
npm run dev
# Opens at http://localhost:5173/portfolio/

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Deploy to GitHub Pages

**Step 1 — create the repo**

Create a public GitHub repository named exactly `portfolio`.

**Step 2 — push the code**

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

**Step 3 — enable Pages**

Go to your repo on GitHub: **Settings > Pages > Source > GitHub Actions**.

The workflow in `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`.

**Step 4 — update for future changes**

```bash
git add .
git commit -m "Your message"
git push
```

> If your repo is named something other than `portfolio`, update `base` in `vite.config.js` to match.

---

## Project structure

```
portfolio/
├── public/
│   ├── images/            # 52 project and personal photos (img_00 ... img_51)
│   ├── favicon.svg        # Site icon
│   └── 404.html           # Redirects unknown paths to index for SPA routing
│
├── src/
│   ├── components/
│   │   ├── Nav.jsx        # Fixed nav bar with active section tracking
│   │   ├── Hero.jsx       # Landing section with profile photo and stats
│   │   ├── About.jsx      # Bio, interests, and portrait photos
│   │   ├── Projects.jsx   # Project cards with descriptions and tech tags
│   │   ├── Code.jsx       # Syntax-highlighted code samples
│   │   ├── Experience.jsx # Work history as an amber timeline
│   │   ├── Skills.jsx     # Animated skill bars triggered by scroll
│   │   ├── Gallery.jsx    # Tabbed image gallery with lightbox
│   │   ├── Leadership.jsx # Community and leadership role cards
│   │   ├── Creative.jsx   # Poem excerpt and creative writing section
│   │   ├── Contact.jsx    # Contact links and copy-email button
│   │   └── Footer.jsx     # Copyright and availability status
│   │
│   ├── App.jsx            # Root component, circuit overlay, scroll effects
│   ├── main.jsx           # React entry point, mounts App to #root
│   └── index.css          # Design system: CSS variables, layout, all styles
│
├── index.html             # HTML shell with font imports and meta tags
├── vite.config.js         # Vite config with base path for GitHub Pages
├── package.json           # Scripts and dependencies
├── .gitignore             # Excludes node_modules and dist from git
└── .github/
    └── workflows/
        └── deploy.yml     # CI/CD pipeline that deploys to GitHub Pages
```

---

## Updating content

All content lives in the component files as plain JavaScript arrays or JSX. No CMS, no database.

| What to update       | File                    | What to edit               |
|----------------------|-------------------------|----------------------------|
| Profile photo        | `Hero.jsx`              | `PROFILE_IMG` constant     |
| Hero stats           | `Hero.jsx`              | `STATS` array              |
| Bio text             | `About.jsx`             | The paragraph blocks       |
| Interests            | `About.jsx`             | `INTERESTS` array          |
| Projects             | `Projects.jsx`          | `PROJECTS` array           |
| Work experience      | `Experience.jsx`        | `TIMELINE` array           |
| Skill bars           | `Skills.jsx`            | `GROUPS` array, `w` values |
| Gallery tabs/images  | `Gallery.jsx`           | `TABS` array               |
| Leadership roles     | `Leadership.jsx`        | `CARDS` array              |
| Poem text            | `Creative.jsx`          | The blockquote block       |
| Contact links        | `Contact.jsx`           | `LINKS` array              |

**Adding a new image:**
1. Drop the file into `public/images/`
2. Reference it as `/portfolio/images/your-file.jpg`

---

## Design system

Defined as CSS custom properties in `index.css`:

```css
--amber:    #ff8800   /* primary accent, CTAs, timeline markers */
--violet:   #aa00ff   /* secondary accent, code tokens, hover states */
--lavender: #cc77ff   /* labels and subtitles */
--gold:     #ffcc00   /* gradient mid-stop */
--neon-cyan:#00ffe0   /* circuit veins, tertiary accents */
--bg:       #060309   /* root background */
```

Fonts: **Bebas Neue** for headings, **Syne** for body, **IBM Plex Mono** for labels and code.
