# NPrep – 7-Day Study Restart Loop

## 1. Project Overview

NPrep is a nursing exam preparation platform that provides learning resources and practice opportunities for nursing students and exam aspirants.

The objective of this project is to design a seven-day comeback experience for dormant free users. The experience should help them understand why they stopped studying, restart with a small and relevant activity, and gradually build a repeat study habit.

This project is demonstrated through a high-fidelity, clickable mobile prototype based on the existing NPrep application.

The strategy is called **The 7-Day Study Restart Loop**.

## 2. Problem Statement

NPrep already sends notifications encouraging users to explore different app features. It also has Super Mode, which provides a daily learning plan, learning resources and progress tracking.

Therefore, another seven-day feature-discovery campaign or a separate daily study planner would duplicate existing experiences.

The objective is different.

We want to help dormant free users understand what stopped them from studying, restart with a small and relevant activity, and gradually build a repeat study habit.

Users may stop because of time, uncertainty about what to study next, lost motivation, another platform, or unfinished exam exploration. Those reasons are product hypotheses and still need validation.

## 3. Target Users

The comeback experience focuses on:

**Working Nursing Aspirants**
- Preparing for nursing recruitment examinations.
- May have limited preparation time due to work schedules.
- Need flexibility when accessing learning resources.

**Nursing College Students**
- Studying BSc Nursing or GNM.
- Exploring future nursing examinations and career opportunities.
- May need encouragement to develop consistent preparation habits.

These are initial user segments and behavioural assumptions that require validation.

## 4. Project Goals

1. Understand why dormant free users stopped studying.
2. Help them complete a first meaningful study activity using existing free resources.
3. Encourage return through reminders that fit a preferred study time.
4. Make recorded study progress visible.
5. Support users who miss a day, without a punishment-based streak.
6. Encourage repeat meaningful study activity beyond the seven-day journey.

The focus is engagement and retention, not paid conversions.

Do not create a new learning plan or duplicate Super Mode. Use existing NPrep features and resources wherever possible.

## 5. Existing Application Recreation

The project includes approximately 30 reference screenshots of the existing NPrep application.

Use these screenshots as the primary source for recreating the interface.

Recreate the relevant screens while maintaining:

- Original NPrep branding.
- Colours and typography.
- Icons and navigation.
- Card styles and layouts.
- Existing screen structure.
- Consistent spacing and visual hierarchy.

Do not redesign the entire application.

Do not invent existing features or change the functionality of Super Mode.

The live app uses the tab label **Videos**. Keep that label in the prototype.

## 6. Existing NPrep capabilities and proposed changes

### Existing NPrep capabilities

Based on the assignment and the reference screenshots, NPrep already provides:

- Home, QBank, Videos, Tests, Buy, Profile and Super Mode.
- Daily Quiz on Home.
- Free-plan usage limits on Profile.
- Super Mode daily planning and progress tracking.
- Notifications that encourage feature exploration.

### Proposed product changes

These changes are proposed for the comeback prototype. They are not existing NPrep features.

- A comeback entry point for a dormant user.
- A Day 1 barrier-selection check-in.
- Study-duration selection.
- A relevant activity recommendation using existing free resources.
- Simulated study reminders and comeback notifications.
- A progress summary from recorded prototype activity.
- A flexible catch-up experience after a missed day.
- A Day 6 challenge using existing free resources.
- A Day 7 weekly recap.

Supporting discoverability already added in this prototype, and still proposed rather than existing:

- FREE labels and sample free-resource counts.
- Optional Save for Later and My Saved Resources.

FREE labels and Save for Later can help users reach free resources. They are supporting tools. They are not the seven-day campaign.

## 7. Seven-Day Study Restart Loop

Create a simulated mobile notification experience covering seven days. The journey should respond to user behaviour.

### Day 1 – Understand the barrier

Purpose: Understand why the user stopped studying.

When the dormant user returns, show a short check-in:

“What made it difficult to continue your preparation?”

Options:
- I couldn't find enough time.
- I wasn't sure what to study next.
- I lost motivation.
- I'm preparing using another platform.
- I'm still exploring my exam options.

Allow the user to select an option and choose a comfortable study duration. Also collect a preferred study time for later reminders.

This is a proposed new interaction, not an existing NPrep feature.

### Day 2 – Make restarting easy

Purpose: Help the user complete their first meaningful study activity.

Show one relevant, short activity using existing free NPrep resources.

Examples:
- Daily Quiz
- QBank practice
- Free video
- Available free test

The suggested activity should be relevant to the user's preparation goal and available time.

### Day 3 – Build a routine

Purpose: Encourage the user to return at a comfortable time.

Use the preferred study time collected earlier.

Show a reminder and a direct link to the relevant study activity.

### Day 4 – Show progress

Purpose: Make the user's effort visible.

Show progress using actual prototype activity data, such as:
- Questions attempted
- Topics practised
- Activities completed
- Study days

Do not display fabricated real-world user statistics.

### Day 5 – Flexible restart

Purpose: Prevent users from dropping off after missing a day.

If the user misses a session, show a supportive message:

“Missed a day? That's okay. You can start again today.”

Offer one manageable activity.

Do not create a punishment-based streak system.

### Day 6 – Reinforce learning

Purpose: Encourage another meaningful study session.

Suggest a short preparation challenge using existing free resources, relevant to the user's preparation goal.

### Day 7 – Weekly recap

Purpose: Reinforce progress and encourage repeat engagement.

Show a weekly recap containing:
- Active study days
- Questions attempted
- Activities completed

Encourage the user to continue their preparation the following week.

Only show metrics supported by the prototype's recorded interactions.

## 8. Behaviour-based experience

The seven-day journey should not be a rigid sequence of notifications.

- If the user opens the notification but does not complete an activity, offer a smaller activity.
- If the user completes an activity, encourage the next relevant activity.
- If the user misses a day, offer a flexible restart.
- If the user becomes active again, reduce or stop comeback reminders.
- If the user is already active, do not continue showing unnecessary reactivation messages.

Use simple local state or sample data. A backend is not required.

## 9. Notification Prototype

Create a simulated mobile lock screen displaying NPrep notifications.

Requirements:

- Display the seven-day comeback notifications.
- Allow the reviewer to select a notification.
- Navigate to the corresponding experience.
- Show how the journey changes based on user activity.
- Provide a way to return to the notification demonstration.

These are simulated notifications. Do not implement real push notifications.

## 10. Prototype Functionality

The prototype should support:

- Navigation between Home, QBank, Videos and Tests.
- Clickable cards, buttons and navigation elements.
- Sample interactions within each section.
- Notification-to-experience navigation.
- Barrier, duration and study-time selection.
- Activity completion, progress and weekly recap.
- Missed-day restart and already-active states.
- Save and revisit interactions for the optional Save for Later feature.

Actual video playback, real test-taking, login systems and backend functionality are not required.

Use sample content only where necessary. Label sample catalogue counts as sample data.

## 11. Success metrics

**Primary metric**
Percentage of targeted dormant free users who return and complete meaningful study activities across multiple days.

**Supporting metrics**
- Comeback rate.
- First meaningful study action rate.
- Active study days.
- Day 7 retention.

Distinguish notification clicks from actual study activity.

## 12. Unvalidated hypotheses and limitation

Unvalidated hypotheses include: users stop for distinct barriers; a small first activity is easier to complete; preferred-time reminders support return; visible personal progress reinforces effort; and a supportive missed-day message reduces drop-off.

This strategy is based on the information provided in the assignment, exploration of the NPrep app, and product hypotheses. Direct user interviews and internal engagement data were not available. The hypotheses should be validated through user research and product analytics before implementation.

## 13. Development Approach

Build the prototype in stages.

**Stage 1 – Reference Analysis**
Inspect the reference images and understand existing navigation.

**Stage 2 – Existing Screen Recreation**
Recreate the existing NPrep screens.

**Stage 3 – Supporting UI and restart-loop design**
Keep useful discoverability additions. Design the Study Restart Loop without redesigning the app.

**Stage 4 – Seven-Day Study Restart Loop**
Build the simulated notification interface, check-in, recommendations, progress, missed-day restart, challenge and recap.

**Stage 5 – Final Review**
Test navigation, all seven days, barrier selections, completed activities, missed days and weekly recap.

## 14. Technology

- Cursor for AI-assisted development.
- React for frontend development.
- Tailwind CSS for styling.
- Local sample data for interactions.
- No backend or database required.

## 15. Final Deliverable

A high-fidelity, mobile-first, clickable NPrep prototype demonstrating:

1. Existing NPrep application screens.
2. The proposed 7-Day Study Restart Loop.
3. Simulated comeback notifications and behaviour-based navigation.
4. Supporting FREE labels and optional Save for Later, clearly marked as proposed.

The final prototype should clearly communicate how the proposed experience can help dormant free users restart meaningful study and develop repeat engagement.
