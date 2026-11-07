# Mohamed Sameer M – Data Science Portfolio

React + Vite + Tailwind CSS + Three.js (React Three Fiber, Drei) + Framer Motion + Lucide + Recharts.

## Run locally (VS Code)
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # test the production build
```

## Edit your content
Everything lives in **`src/data/profile.js`**: hero text, about, skills, projects, internships, education, certificates.

| Want to change | Do this |
|---|---|
| Resume | Replace `public/Sameer_Resume.pdf` (keep the filename) |
| Profile photo | Add a square `public/profile.jpg` (a placeholder shows until then) |
| Add a project | Add it to `builtProjects` with `repo: 'RepoName'` (and `demo: 'https://…'` if hosted) |
| Project screenshots | Not used by default, so nothing can look broken. Add images in `public/projects/` if you want them |
| Certificate | Add `{ title, issuer, image: '/certs/x.png', link }` to `certificates` |

Notes:
- All content comes from your resume. Nothing else is shown.
- GitHub buttons check your real repo list from the GitHub API in the browser. If a repo name is not found, the button points to your GitHub profile instead of a dead link.
- Skill cards show no percentages. The animated line is decoration only.

## Contact form
Without setup it validates the form and opens the visitor's mail app (mailto). For real submissions: create a free form at formspree.io, copy `.env.example` to `.env`, and set `VITE_FORM_ENDPOINT`. On Vercel add the same variable under Project Settings → Environment Variables, then redeploy.

## Upload to GitHub
```bash
git add . && git commit -m "Redesign portfolio" && git push
```

## Deploy to Vercel
Import the repo at vercel.com/new. Vite is auto-detected (build `npm run build`, output `dist`). `vercel.json` adds caching headers.

## Performance
The 3D scene is lazy-loaded in its own chunk. Phones and low-core devices get a smaller scene and a capped pixel ratio. WebGL failure or `prefers-reduced-motion` falls back to a static or CSS visual. The custom cursor only appears with a mouse.
