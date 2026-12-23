# How to showcase the NPrep prototype

This prototype is a clickable sample of the existing NPrep app plus the proposed **7-Day Study Restart Loop**. Use it in a review, class presentation, or stakeholder walkthrough.

## What you are showing

- Recreated NPrep screens: Home, QBank, Videos, Tests, Buy, Profile, Super Mode
- Proposed comeback journey for dormant free users
- Simulated notifications, not real push notifications
- Progress based only on actions completed in the prototype

Say clearly that FREE labels, Save for Later, the barrier check-in, reminders, progress, missed-day restart, challenge, and recap are proposed additions.

## Start the prototype

Public sample: [https://subramanyacharan.github.io/N-Prep-MVP/](https://subramanyacharan.github.io/N-Prep-MVP/)

Anyone with that link can open the prototype in a browser. No local server is required.

For local editing:

```bash
cd prototype
npm install
npm run dev
```

Open the local URL shown in the terminal, usually `http://127.0.0.1:5173/`.

Before presenting, click **Reset** so the demo starts from Day 1.

## Present to people in the same room

1. Open the prototype on your laptop.
2. Share your screen in the meeting, or connect the laptop to a projector.
3. Keep the browser wide enough to show the phone and the demo controls.
4. Follow the demonstration script below.

## Let others open it on the same Wi-Fi

Stop the current server if needed, then start it on the local network:

```bash
cd prototype
npm run dev -- --host 0.0.0.0 --port 5173
```

Find your laptop IPv4 address with `ipconfig`. Other people on the same Wi-Fi can open:

`http://YOUR-IP:5173/`

Windows Firewall may ask to allow Node.js. Allow it for private networks.

## Let others open it from another place

Share this GitHub Pages URL:

[https://subramanyacharan.github.io/N-Prep-MVP/](https://subramanyacharan.github.io/N-Prep-MVP/)

The page stays online without this laptop running. Each visitor’s demo progress stays in that browser’s local storage.

Do not present this as a live NPrep product. It is a sample prototype with local data only.

## 10-minute demonstration script

1. Start on the lock screen in **Comeback experience**.
2. Tap Day 1 and complete the barrier check-in.
3. Open the recommended free activity and complete it.
4. Open Day 3 and show the preferred study-time reminder.
5. Open Day 4 and show progress from the completed activity.
6. Click **Missed day**, then show the supportive restart message.
7. Open Day 6 and start the short challenge.
8. Open Day 7 and show the weekly recap.
9. Open a notification, leave without completing the activity, then show the smaller Daily Quiz.
10. Click **Already active** and show that reactivation messages pause.
11. Switch to **Current app** to show the original Home screen.
12. Open **Super Mode** and confirm it remains the existing daily plan.

## What to say if asked about limits

- There is no login, payment, backend, or real notification delivery.
- Video playback and test scoring are simulated.
- Free catalogue counts in the prototype are sample numbers.
- The strategy still needs user research and product analytics before real implementation.
