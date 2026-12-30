# Simran Saluja — professional portfolio

A static, dependency-free starter for simransaluja.com.

## Preview
```bash
python3 -m http.server 8000 --directory public
```
Open http://localhost:8000.

## Personalize
- `public/profile.js`: role, introduction, about, skills, CV link, experience, projects, and contact links.
- `public/styles.css`: visual identity and responsive layout.
- `public/index.html`: semantic page structure.

The starter intentionally displays preparation messages where professional details have not yet been supplied. Replace them with approved content before production publishing.

## Intended Git and Netlify workflow
1. Use the separate `simransaluja` branch in `Fighterladki/OpenAI27`. This repository is public; never commit private information or secrets.
2. Keep the portfolio source on `simransaluja`; do not modify `gh-pages`.
3. In the existing Netlify project, configure continuous deployment using that repository. Keep the existing project and custom domain; do not create a second Netlify project.
4. Set production branch `simransaluja`, publish directory `public`, no build command. The root `netlify.toml` already specifies the publish directory.
5. Connect the repository to a private reusable Codex Cloud environment. The site is dependency-free; no install or build script is required.
6. For future changes, use a feature branch and pull request, review the Netlify Deploy Preview, then merge only after the owner approves publishing.
7. If a published change is incorrect, revert the relevant commit and let Netlify redeploy the corrected code.
8. Keep the existing Wix DNS records unchanged.

**Current status:** starter source is maintained in the separate `simransaluja` branch. Netlify continuous deployment and the Codex Cloud environment remain to be configured.
