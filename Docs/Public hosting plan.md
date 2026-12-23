# Public hosting plan

## Goal

Publish the NPrep prototype at a lasting public URL that anyone can open, without needing this laptop, the local Vite server, or the same Wi-Fi.

The shared page should remain the clickable sample: recreated NPrep screens plus the proposed 7-Day Study Restart Loop.

## Current situation

- The prototype is a static React app. After `npm run build`, it can be hosted as files.
- Local demo currently runs at `http://127.0.0.1:5173/`. That link works only on this computer.
- The workspace sits inside a larger git folder whose remote is `https://github.com/subramanyacharan/first-project.git`. That remote belongs to a different project and must not be used for this prototype.
- GitHub CLI is already signed in as `subramanyacharan`.
- Vercel and Netlify CLIs are not installed.

## Recommended host

Use **GitHub Pages** from a new public repository dedicated to this prototype.

Why this host:
- It gives a stable `https://` link.
- It stays online without the laptop running.
- The GitHub account is already available.
- The prototype has no backend, so static hosting is enough.

Proposed public URL shape:

`https://subramanyacharan.github.io/nprep-restart-loop/`

The exact URL depends on the repository name chosen at publish time.

## What must be prepared before publishing

1. **Keep this project separate.** Create a new git repository in `Nprep MVP/`. Do not commit or push through the parent `projects` repository.
2. **Add a project `.gitignore`.** Ignore `prototype/node_modules`, `prototype/dist`, and local environment files.
3. **Make client-side routes work on GitHub Pages.** Direct visits to `/lock`, `/home`, or `/comeback/recap` must still load the app. Add a Pages fallback such as `404.html`.
4. **Set the Vite base path** to the repository name, for example `/nprep-restart-loop/`, so scripts and styles load from the project Pages URL.
5. **Build from `prototype/`.** Publish the contents of `prototype/dist`.
6. **Keep the sample clearly labelled.** The public page is a prototype, not the live NPrep product.

## Publish sequence

1. Confirm the repository name, default `nprep-restart-loop`.
2. Initialise git in `Nprep MVP/` only.
3. Commit the prototype, docs, and reference images needed for the sample.
4. Create a new public GitHub repository.
5. Push the project.
6. Enable GitHub Pages from GitHub Actions or the `gh-pages` branch.
7. Open the public URL and check:
   - lock screen loads
   - Day 1 check-in works
   - a recommended activity can be completed
   - refresh on `/home` or `/lock` does not 404
   - Current app and Super Mode still open
8. Put the final URL in `Docs/Showcase guide.md` and `prototype/README.md`.

## What the public link will and will not do

The public link will:
- Open on phone or desktop browsers
- Keep each visitor’s demo progress in that browser’s local storage
- Allow anyone with the URL to click through the sample

The public link will not:
- Require login
- Store shared analytics
- Send real notifications
- Connect to NPrep production systems

## After publishing

- Share only the GitHub Pages URL.
- If the prototype changes, rebuild and republish so the same URL shows the update.
- Keep local `npm run dev` for editing.

## Out of scope for this hosting step

- Custom domain
- Password protection
- Real NPrep deployment
- Using the existing `first-project` GitHub remote
