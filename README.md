# Delfia Putri Yanda — Personal Portfolio Website

Complete static portfolio website combining Supply Chain Automation (SAP Stock Report & Tableau ReturnRotate), Inventory Health & Replenishment (APEX), Project Management (Jira Kanban, EU–ASEAN Policy Dialogue), General Affairs, and Published ESG Research.

## Project Structure

```text
delfia-portfolio-website/
├── index.html                  # Main single-page responsive portfolio + live Inventory Replenishment Simulator
├── PORTFOLIO.md                # Consolidated Markdown portfolio
├── README.md                   # Deployment instructions
├── .nojekyll                   # Disables Jekyll processing on GitHub Pages
├── .github/workflows/deploy.yml# Automated GitHub Pages deployment workflow
└── assets/
    ├── css/styles.css          # Editorial monochrome + executive teal responsive stylesheet
    ├── js/main.js              # Category filtering, case study modals & live simulator logic
    └── img/                    # Custom SVG architecture diagrams
```

## Publish for Free in 2 Minutes

### Option A: GitHub Pages (Recommended)
1. Create a new public repository on GitHub named `delfiaayanda.github.io` (or `portfolio`).
2. Upload all files inside this folder (`index.html`, `PORTFOLIO.md`, `.nojekyll`, `assets/`, `.github/`) to the repository root and commit.
3. Open **Settings &rarr; Pages**, select **Deploy from a branch** (`main` / `/ (root)`), and click **Save**. Your live URL (`https://<your-username>.github.io/`) will be active within ~60 seconds.

### Option B: Cloudflare Pages (Drag-and-Drop, Zero Git Needed)
1. Log in to [dash.cloudflare.com](https://dash.cloudflare.com) &rarr; **Workers & Pages &rarr; Create &rarr; Pages &rarr; Upload assets**.
2. Drag and drop this extracted project folder (or upload the `.zip` directly) and click **Deploy site**.
3. Cloudflare immediately publishes your site to a free `*.pages.dev` public URL.
