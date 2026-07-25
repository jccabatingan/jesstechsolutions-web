# JessTech Solutions — React Website

A Vite + React site for JessTech Solutions, styled to match the JessTech
Facebook page branding (black background, blue gradient, shield/JT logo).

## Project structure
```
jesstech-react/
├── .github/workflows/deploy.yml   ← auto-builds & deploys on every push
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── assets/            ← logo.png, hero-devices.jpg (from your brand images)
    └── components/        ← Header, Hero, About, Services, Contact, Footer, Icons
```

## Run it locally first (optional but recommended)
You'll need [Node.js](https://nodejs.org) (v18 or newer) installed.

```bash
npm install
npm run dev
```
Open the local URL it prints (usually `http://localhost:5173`) to preview the site.

## Upload to GitHub & deploy with GitHub Pages

### 1. Create the repository
On GitHub, create a new repository — e.g. `jesstech-solutions`. Leave it empty (no README/license).

### 2. Set the correct base path
Open `vite.config.js` and make sure `base` matches your repo name exactly:
```js
base: '/jesstech-solutions/',
```
If you name your repo something else, change this to `'/your-repo-name/'`.

### 3. Push the code
From inside the `jesstech-react` folder:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/jesstech-solutions.git
git push -u origin main
```

### 4. Turn on GitHub Pages
1. Go to your repo → **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. That's it — the included workflow (`.github/workflows/deploy.yml`) will build the
   site with `npm run build` and publish it automatically every time you push to `main`.
4. Check the **Actions** tab for build progress. Once it finishes, your site is live at:
   `https://<your-username>.github.io/jesstech-solutions/`

### Updating the site later
Just edit the files in `src/`, then:
```bash
git add .
git commit -m "Update site"
git push
```
GitHub Actions rebuilds and redeploys automatically — no manual build step needed.

## Editing content
- **Colors / fonts**: CSS variables at the top of `src/App.css`
- **Text content**: each section lives in its own file under `src/components/`
- **Logo / hero photo**: swap the files in `src/assets/` (keep the same filenames, or update the `import` lines in `Header.jsx`, `Footer.jsx`, and `Hero.jsx`)
