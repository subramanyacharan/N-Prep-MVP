# Prototype change plan – 7-Day Study Restart Loop

This plan maps the existing prototype to the new strategy. Existing NPrep recreations stay in place. Only the comeback journey changes.

## Existing screens to preserve

| Screen | Route | Role after the strategy change |
|---|---|---|
| Home | `/home` | Existing NPrep Home, plus a proposed restart card in Comeback mode |
| QBank and subject sample | `/qbank`, `/qbank/:subjectId` | Existing practice destination for recommended QBank activity |
| Videos and subject sample | `/videos`, `/videos/:subjectId` | Existing free-video destination |
| Tests, series, attempt | `/tests`, `/tests/series/:seriesId`, `/tests/:testId` | Existing free-test destination |
| Daily Quiz sample | `/quiz` | Existing short activity used as the smaller restart action |
| Buy, Profile, Edit Profile | `/buy`, `/profile`, `/profile/edit` | Unchanged existing screens |
| Super Mode | `/super-mode` | Unchanged existing daily plan |
| My Saved Resources | `/saved` | Supporting proposed feature, kept |

## Existing components to reuse

- Phone frame, status bar, bottom navigation, Super Mode pill
- FREE / PAID badges and Proposed tag
- Save for Later
- Current app / Comeback experience toggle
- Local sample content and `localStorage` state
- Day 1 sheet pattern, reminder-time options, and preparation goals

## Existing implementation to modify

| Current piece | Change |
|---|---|
| Day 1 goal and reminder sheet | Replace with barrier, study duration, and preferred study time |
| Home comeback surface | Keep FREE strip as support. Make the restart action primary |
| Demo rail | Add day selector, lock screen, missed day, already-active, and reset |
| Sample quiz, QBank, video, and test completion | Record prototype activity for progress and recap |
| Default launch | Comeback mode opens the simulated lock screen |

## Existing implementation to keep with a smaller role

- FREE labels, free filters, and sample counts
- Save for Later

These remain useful for reaching free resources. They are no longer the seven-day campaign.

## New screens and interactions

| Addition | Route | Purpose |
|---|---|---|
| Simulated lock screen | `/lock` | Show seven comeback notifications and open the matching experience |
| Barrier check-in | `/comeback/check-in` | Day 1 barrier, duration, and study time |
| Activity recommendation | `/comeback/activity` | Day 2 short activity, including a smaller fallback |
| Study reminder | `/comeback/reminder` | Day 3 reminder at the preferred study time |
| Progress summary | `/comeback/progress` | Day 4 progress from recorded activity |
| Flexible restart | `/comeback/restart` | Day 5 missed-day recovery |
| Short challenge | `/comeback/challenge` | Day 6 challenge using existing free resources |
| Weekly recap | `/comeback/recap` | Day 7 recap from recorded metrics |

All new screens are marked **Proposed**.

## Behaviour mapping

| User behaviour | Prototype response |
|---|---|
| Opens a notification and does not complete an activity | Offer the smaller Daily Quiz |
| Completes an activity | Offer the next relevant activity |
| Misses a day | Show the flexible restart message and one manageable activity |
| Becomes active on two or more study days | Reduce later comeback reminders |
| Already active | Pause reactivation messages |

## Out of scope

- Real push notifications
- A new learning plan
- Changes to Super Mode
- Backend, login, payments, playback, or scored tests
- Fabricated real-world user statistics
