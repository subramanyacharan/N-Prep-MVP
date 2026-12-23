# NPrep prototype

High-fidelity mobile recreation of the existing NPrep app for the **7-Day Study Restart Loop**.

- **Current app** recreates the existing NPrep screens.
- **Comeback experience** adds the proposed restart loop: barrier check-in, recommended free activity, simulated notifications, progress, missed-day restart, Day 6 challenge, and weekly recap.
- Supporting proposed additions from the earlier build remain: FREE labels, sample free-resource counts, and Save for Later.

Super Mode is unchanged. The restart loop uses existing free NPrep resources and does not create a new learning plan.

## Public sample

Open [https://subramanyacharan.github.io/N-Prep-MVP/](https://subramanyacharan.github.io/N-Prep-MVP/). This is a prototype with local sample data, not the live NPrep product.

## Run

```bash
cd prototype
npm install
npm run dev
```

Open the local Vite URL. In Comeback experience, start from the simulated lock screen. Use Reset before a presentation. Use the day controls, Missed day, and Already active to walk through the journey.

To let others on the same Wi-Fi open the prototype:

```bash
npm run dev -- --host 0.0.0.0 --port 5173
```

Then share `http://YOUR-IP:5173/`. Full presenter notes are in `Docs/Showcase guide.md`.

## Folder structure

```
prototype/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── context/          # mode, saved items, check-in, activity, demo state
    ├── data/             # local sample content and restart-loop copy
    ├── components/
    │   ├── layout/       # phone frame, demo rail, tabs, FAB
    │   └── ui/           # icons, FREE/PAID badges, save button
    └── screens/
        ├── home/
        ├── qbank/
        ├── videos/
        ├── tests/
        ├── buy/
        ├── profile/
        ├── saved/
        ├── super-mode/
        ├── comeback/     # proposed restart-loop screens
        └── shared/
```

## Comeback journey

1. Day 1 check-in: barrier, study duration, current work schedule, preferred study time, preparation goal
2. Day 2 recommended short activity using Daily Quiz, QBank, a free video, or a free test
3. Day 3 reminder at the preferred study time
4. Day 4 progress from recorded prototype activity
5. Day 5 flexible restart after a missed day
6. Day 6 short challenge
7. Day 7 weekly recap

If a notification is opened and no activity is completed, the prototype offers a smaller Daily Quiz. If the user is already active, reactivation messages pause.

Progress and recap show only interactions recorded in this prototype. Sample catalogue counts are labelled as sample data.
