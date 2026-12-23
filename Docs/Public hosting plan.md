# Public hosting plan

## Goal

Publish the NPrep prototype at a lasting public URL that anyone can open, without needing this laptop, the local Vite server, or the same Wi-Fi.

The shared page remains the clickable sample: recreated NPrep screens plus the proposed 7-Day Study Restart Loop.

## Status

**Published.**

- Repository: [https://github.com/subramanyacharan/N-Prep-MVP](https://github.com/subramanyacharan/N-Prep-MVP)
- Public URL: [https://subramanyacharan.github.io/N-Prep-MVP/](https://subramanyacharan.github.io/N-Prep-MVP/)

The repository is public. GitHub Pages deploys from GitHub Actions on `main`. The parent `first-project` remote was not used.

## What was prepared

1. This project has its own git repository in `Nprep MVP/`.
2. `.gitignore` ignores `prototype/node_modules`, `prototype/dist`, and local environment files.
3. Production Vite `base` is `/N-Prep-MVP/`. Development still uses `/`.
4. `BrowserRouter` uses `basename={import.meta.env.BASE_URL}`.
5. The production build copies `index.html` to `404.html` so direct visits to `/lock`, `/home`, or `/comeback/recap` still load the app.
6. `.github/workflows/deploy-pages.yml` builds `prototype/` and deploys `prototype/dist`.

## Publish checks completed

- Lock screen loads
- Day 1 check-in works
- A recommended Daily Quiz activity can be completed
- Refresh on `/home`, `/lock`, `/super-mode`, and `/comeback/recap` does not 404
- Current app and Super Mode still open

## What the public link does and does not do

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
- If the prototype changes, push to `main`. The same URL updates after the Pages workflow finishes.
- Keep local `npm run dev` for editing.

## Out of scope for this hosting step

- Custom domain
- Password protection
- Real NPrep deployment
- Using the existing `first-project` GitHub remote
