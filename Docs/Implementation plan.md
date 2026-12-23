# NPrep 7-Day Study Restart Loop — Implementation Plan

This plan turns `Docs/Problem statement.md` and `Docs/project-brief.md` into a build sequence for a high-fidelity, clickable mobile prototype. It is based on the updated Study Restart Loop strategy and the 30 screenshots in `Nprep Ref images/`.

The prototype recreates the existing NPrep app, keeps supporting free-resource discoverability, and demonstrates a behaviour-based seven-day restart loop. The goal is meaningful study engagement for dormant free users. Paid conversion is out of scope.

This strategy is based on the information provided in the assignment, exploration of the NPrep app, and product hypotheses. Direct user interviews and internal engagement data were not available. The hypotheses should be validated through user research and product analytics before implementation.

---

## 1. Problem analysis

### What is going wrong

NPrep already has feature-discovery notifications and Super Mode. A second discovery campaign or a separate daily planner would duplicate those experiences.

Some free users still become dormant. The open problem is helping them understand why they stopped, restart with a small relevant activity, and return for repeat study.

### Who this is for

| Segment | Need | Prototype implication |
|---|---|---|
| Working nursing aspirants | Short, flexible sessions around shifts | Duration and reminder choices should feel time-light. |
| BSc Nursing / GNM students | Habit-building and exam exploration | Recommendations should stay relevant to the selected preparation goal. |

These segments are assumptions. The prototype should support both without claiming validated research.

### What success looks like

A reviewer can:

1. Open a simulated lock screen and step through Days 1–7.
2. Complete the Day 1 barrier check-in.
3. Open a recommended free activity and record completion.
4. See progress and a weekly recap based on that recorded activity.
5. Simulate a missed day and recover without a streak penalty.
6. See reminders reduce after repeat activity, and pause if the user is already active.
7. Return from the app to the notification demo at any time.

### Constraints from the brief

- Recreate existing NPrep screens from the reference images. Do not redesign the whole app.
- Keep original branding, colour, type, icons, cards, spacing, and navigation.
- Do not invent existing features.
- Do not change Super Mode behaviour.
- Do not create a new learning plan.
- Use React, Tailwind CSS, and local sample data.
- No backend, login, real video playback, real test-taking, or real push notifications.
- Distinguish existing NPrep UI from proposed changes.
- Show only progress metrics supported by recorded prototype interactions.

---

## 2. Reference inventory

All 30 images were inspected and grouped by screen type and flow.

### 2.1 Screen map

```
Bottom navigation
├── Home
│   ├── Quizzes carousel
│   ├── Shortcut row (MPSC DMER, Strategy, HighYield, Learn, Achievers)
│   ├── Topper carousel
│   ├── Continue watching / notes
│   ├── Job alerts
│   ├── Mentorship
│   ├── Lectures / QBank / Tests / MPSC DMER cards
│   └── Super Mode floating button
├── QBank
│   ├── Featured MCQ attempt
│   ├── Revision List / Subject PYQs
│   └── All Subjects (E6) list
├── Videos  ← app label; some briefs call this Learn
│   ├── Exam mode / College mode switch
│   ├── Continue Watching
│   ├── Rapid Revision 2.0
│   └── Subjects with year filters
├── Tests
│   ├── PYQ Test
│   ├── Subject Test
│   ├── Daily Test → exam test list
│   ├── Mini Test
│   └── Live Test
└── Buy
    └── GOLD Batch upsell

Supporting screens
├── Profile (hamburger)
│   └── Edit Profile
└── Super Mode
    ├── Today plan
    └── Weekly plan
```

### 2.2 Image groups

| Group | Files | Role in prototype |
|---|---|---|
| Home | `home screen 1.png` – `home screen 5.png` | Existing return surface; proposed restart card sits here in Comeback mode |
| QBank | `Q bank screen 1.png`, `Q bank screen 2.png` | Recommended practice destination |
| Videos / Learn | `Videos screen 1.png` – `Videos screen 8.png` | Recommended free-video destination |
| Tests | `Test screen 1.png` – `Test screen 7.png` | Recommended free-test destination |
| Buy | `Buy screen 1.png` | Keep as existing tab; do not turn the journey into an upsell |
| Super Mode | `Super mode screen 1.png` – `Super mode screen 4.png` | Recreate visually; leave functionality unchanged |
| Profile | `top left profile screen .png`, `Profile edit screen 1.png`, `Profile edit screen 2.png` | Existing account surface and free-usage context |

### 2.3 Existing UI facts that the prototype must respect

**Navigation labels.** The live app uses `Home`, `QBank`, `Videos`, `Tests`, `Buy`. In the prototype, the tab stays `Videos`. Home cards currently say `Lectures`.

**Home structure.** First viewport is quiz + shortcuts + toppers. Resource cards sit below job alerts and mentorship. A blue `Super Mode` pill floats above the tab bar.

**QBank.** Header is `Question Bank`. Featured block shows `10 MCQs · 10 Min` and `Start Attempt`. Subjects show block counts such as `48 Blocks to complete`.

**Videos.** Default captured state is Exam mode. College mode changes subject counts and lecture totals. Mode switching uses a bottom sheet and a loading modal.

**Tests.** Five icon tabs: PYQ Test, Subject Test, Daily Test, Mini Test, Live Test.

**Free-plan evidence already on Profile.** The Profile PASS card shows usage caps:

- Video time `0/300min`
- Test Attempted `1/10`
- QBank Solved `2/25`

These caps are usage limits, not a catalogue of free topics.

**Visual system.** Light grey-blue page background, white cards, bright blue primary buttons, rounded corners, thin shadows, blue active tab.

### 2.4 Gaps in the references

The screenshots do not show:

- FREE badges
- verified free topic / video / test counts
- a Save for Later feature
- a lock-screen notification UI
- a barrier check-in
- a restart recommendation, progress recap, or missed-day flow
- inner QBank question screens or a full test-taking UI
- a video player

Those missing pieces are handled as prototype-only additions or sample interactions, and they are labelled as proposed or simulated.

---

## 3. Scope

### In scope

- Mobile-first clickable prototype in a phone frame
- Recreated Home, QBank, Videos, Tests, Buy, Profile, Edit Profile, Super Mode
- Bottom-tab navigation and key drill-in screens
- Supporting FREE labels, sample counts, and Save for Later
- Day 1 barrier, duration, and study-time check-in
- Simulated lock screen with seven comeback notifications
- Activity recommendation, reminder, progress, missed-day restart, challenge, and recap
- Behaviour rules based on local activity state
- Reviewer controls to jump between days, simulate a missed day, simulate an already-active user, and reset the demo

### Out of scope

- Real authentication, payments, or GOLD checkout
- Real notification permission, scheduling, or backend
- Actual video playback
- Full timed test engine or scored QBank attempts
- Changing Super Mode tasks, unlock rules, or plan logic
- A new daily learning plan
- A full visual redesign of NPrep
- Fabricated real-world engagement statistics

### Naming used in the prototype

| Brief term | Prototype treatment |
|---|---|
| Learn | Videos tab and Videos screens, matching the live app |
| Lectures | Existing Home card label, kept as in the references |
| Free resources | Proposed FREE labels and counts, visually distinct from current NPrep |
| Save for Later | Supporting proposed feature |
| Study Restart Loop | Proposed comeback journey |

---

## 4. Product decisions

1. **Two prototype layers.** Current app recreates NPrep. Comeback experience adds the proposed restart loop. A reviewer toggle makes the comparison easy.
2. **Phone frame plus demo rail.** The NPrep UI sits in a phone mockup. Outside the phone, a reviewer rail selects Day 1–7, opens the lock screen, simulates missed-day and already-active states, and resets the demo.
3. **Counts policy.** Profile caps are real usage limits from the references. Topic, video, and test catalogue counts remain labelled sample numbers.
4. **Day 1 setup is a proposed check-in.** It asks for the study barrier, a comfortable duration, a preferred study time, and a preparation goal used only to keep recommendations relevant.
5. **Recommendations use existing free resources.** Daily Quiz, QBank, Videos, and Tests. Super Mode stays separate.
6. **Progress uses recorded prototype actions only.** Questions attempted, topics practised, activities completed, and study days come from local interactions.
7. **Missed days are supportive.** The restart copy is “Missed a day? That's okay. You can start again today.” There is no streak punishment.
8. **Buy and Super Mode stay reachable.** The seven-day journey does not push GOLD or alter Super Mode.

---

## 5. Proposed experience design

### 5.1 Home

Keep the existing header, quizzes, shortcuts, and visual language.

In Comeback experience mode:

- Show a proposed Study Restart card with the current next action.
- Keep the `Free on NPrep` strip as supporting discoverability.
- If the user is already active, hide reactivation messaging.

### 5.2 Supporting discoverability

Keep the Stage 3 additions:

- FREE labels and free filters on Videos, QBank, and Tests
- Save for Later and My Saved Resources

These help users reach free resources. They are not the seven-day campaign.

### 5.3 Seven-day journey

| Day | Purpose | Destination |
|---|---|---|
| 1 | Understand the barrier | Check-in |
| 2 | Complete a first short activity | Recommended free activity |
| 3 | Return at a preferred study time | Reminder with a direct activity link |
| 4 | Make effort visible | Progress from recorded activity |
| 5 | Recover after a missed day | Flexible restart |
| 6 | Reinforce learning | Short challenge using free resources |
| 7 | Recap the week | Weekly recap from recorded metrics |

Notification copy adapts when the user opens without completing, completes an activity, misses a day, becomes active again, or is already active.

### 5.4 Lock-screen demo

- Simulated lock screen with the seven NPrep notifications.
- Day selector for Days 1–7.
- Each notification is tappable and routes to the mapped experience.
- Persistent control: `Back to notifications`.
- No OS permission prompt.

### 5.5 Local data captured

- Barrier
- Study duration
- Preferred study time
- Preparation goal
- Opened notifications
- Completed activities, topics, and questions
- Missed-day and already-active demo flags

---

## 6. Technical approach

### 6.1 Stack

- Vite + React
- Tailwind CSS
- React Router for screens
- Local JS modules for sample content
- React state + `localStorage` for saved items, check-in choices, activity, and demo mode

### 6.2 App structure

```
prototype/src/
├── data/restartLoop.js
├── context/PrototypeContext.jsx
├── screens/comeback/
│   ├── LockScreen.jsx
│   ├── CheckInScreen.jsx
│   ├── ActivityScreen.jsx
│   ├── ReminderScreen.jsx
│   ├── ProgressScreen.jsx
│   ├── RestartScreen.jsx
│   ├── ChallengeScreen.jsx
│   └── RecapScreen.jsx
└── existing NPrep screens, kept
```

### 6.3 Routing

| Path | Screen |
|---|---|
| `/` | Lock screen in Comeback mode, Home in Current app mode |
| `/lock` | Simulated notifications |
| `/comeback/check-in` | Day 1 check-in |
| `/comeback/activity` | Recommended activity |
| `/comeback/reminder` | Day 3 reminder |
| `/comeback/progress` | Day 4 progress |
| `/comeback/restart` | Day 5 flexible restart |
| `/comeback/challenge` | Day 6 challenge |
| `/comeback/recap` | Day 7 weekly recap |
| existing NPrep paths | Unchanged |

---

## 7. Build stages

### Stage 1 — Reference analysis

**Status:** complete.

### Stage 2 — Existing screen recreation

**Status:** complete.

### Stage 3 — Supporting discoverability

**Status:** complete. FREE labels, sample counts, Save for Later, and the Current / Comeback toggle remain.

The earlier Day 1 goal sheet is replaced by the Study Restart check-in.

### Stage 4 — Seven-Day Study Restart Loop

**Status:** complete.

1. Extend local state for barrier, duration, activity, missed day, and recap.
2. Build the lock screen and seven notifications.
3. Build check-in, recommendation, reminder, progress, restart, challenge, and recap.
4. Record activity from quiz, QBank, video, and test sample completions.
5. Apply behaviour rules and demo controls.

**Exit criteria:**

- Each day opens the correct experience.
- Recommendations change with barrier and duration.
- Progress and recap use recorded activity only.
- Missed-day, smaller-activity, and already-active states can be demonstrated.

### Stage 5 — Final review

**Status:** complete.

Checked navigation, all seven days, barrier selections, completed activities, missed days, weekly recap, Current vs Comeback toggle, and Super Mode. Presenter steps are in `Docs/Showcase guide.md`.

### Stage 6 — Lasting public link

**Status:** complete. Details are in `Docs/Public hosting plan.md`.

The prototype is published from the dedicated repository `https://github.com/subramanyacharan/N-Prep-MVP`. Anyone can open [https://subramanyacharan.github.io/N-Prep-MVP/](https://subramanyacharan.github.io/N-Prep-MVP/) without the local Vite server. The parent `first-project` remote was not used.

---

## 8. Demonstration script

1. Start on the lock screen, Day 1.
2. Tap the notification and complete the barrier check-in.
3. Day 2 opens one recommended free activity. Complete it.
4. Day 3 shows the preferred-time reminder and a direct activity link.
5. Day 4 shows progress from the recorded activity.
6. Simulate a missed day. Day 5 shows the supportive restart message.
7. Day 6 offers a short free-resource challenge.
8. Day 7 shows the weekly recap from recorded metrics.
9. Open a notification without completing an activity and confirm a smaller activity is offered.
10. Mark the user as already active and confirm reactivation messages pause.
11. Toggle Current app to show the original Home hierarchy.
12. Open Super Mode and confirm it still behaves as the existing plan screen.

---

## 9. Success metrics

**Primary metric**
Percentage of targeted dormant free users who return and complete meaningful study activities across multiple days.

**Supporting metrics**
- Comeback rate.
- First meaningful study action rate.
- Active study days.
- Day 7 retention.

Notification clicks are not treated as study activity.

---

## 10. Acceptance criteria

1. Existing NPrep screens remain recognisable from the reference images.
2. Bottom navigation works across the five existing tabs.
3. Comeback mode demonstrates the Study Restart Loop.
4. Day 1 captures a barrier, study duration, and preferred study time.
5. Day 2 recommends one existing free activity.
6. Progress and recap show only recorded prototype metrics.
7. A missed day shows the supportive restart message.
8. The lock screen can show each of the seven notifications and open the matching experience.
9. The journey changes with completed activity, incomplete opens, missed days, and already-active state.
10. Super Mode is visually present and functionally unchanged.
11. The build uses React, Tailwind CSS, and local sample data only.
