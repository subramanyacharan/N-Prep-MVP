# NPrep – 7-Day Study Restart Loop

## Project overview

NPrep is a nursing exam preparation platform. This project designs a seven-day comeback experience for dormant free users and demonstrates it in a high-fidelity, clickable mobile prototype based on the existing NPrep app.

The strategy is called **The 7-Day Study Restart Loop**.

## Problem

NPrep already sends notifications that encourage users to explore app features. It also has Super Mode, which provides a daily learning plan, learning resources, and progress tracking.

Another seven-day feature-discovery campaign, or a separate daily study planner, would duplicate those existing experiences.

The remaining opportunity is different. Some free users stop studying. When they return, they need help understanding what stopped them, restarting with a small and relevant activity, and gradually building a repeat study habit.

## Objective

Help dormant free users:

1. Understand why they stopped studying.
2. Restart with a small activity that uses existing free NPrep resources.
3. Return through relevant reminders.
4. See progress from their own study activity.
5. Recover after a missed day without punishment.
6. Repeat meaningful study activity.

The focus is engagement and retention, not paid conversion.

## Target users

These segments are initial assumptions and still need validation.

**Working nursing aspirants**
- Preparing for nursing recruitment examinations.
- May have limited preparation time because of work schedules.
- Need short, flexible study sessions.

**Nursing college students**
- Studying BSc Nursing or GNM.
- Exploring future nursing examinations and career opportunities.
- May need help restarting a consistent preparation habit.

## Existing NPrep capabilities

These capabilities are treated as already present in NPrep, based on the assignment and the reference screenshots:

- Home, QBank, Videos, Tests, Buy, Profile, and Super Mode.
- Daily Quiz on Home.
- Free-plan usage caps visible on Profile: video time, tests attempted, and QBank solved.
- Super Mode daily plan, learning resources, and progress tracking.
- Feature-discovery notifications that encourage users to explore the app.

The live app labels the learning tab **Videos**. This project keeps that label.

## Proposed product changes

These items are proposed for the prototype. They are not claimed as existing NPrep features.

- A comeback entry point for a dormant user.
- A Day 1 barrier check-in.
- Study-duration and preferred study-time selection.
- A recommended short activity using existing free resources.
- Simulated comeback notifications.
- A progress summary based on recorded prototype activity.
- A flexible missed-day restart.
- A Day 6 short challenge using existing free resources.
- A Day 7 weekly recap.
- Supporting discoverability already built in this prototype: FREE labels, sample free counts, and Save for Later.

The restart loop uses existing NPrep resources. It does not create a new learning plan and does not change Super Mode.

## Unvalidated behavioural hypotheses

These hypotheses should be tested before implementation:

- Dormant free users stop for different reasons, and a short barrier check-in can make the restart more relevant.
- A small first activity is easier to complete than a full study plan.
- Reminders tied to a preferred study time can support return visits.
- Showing the user’s own progress can reinforce effort.
- A supportive missed-day message can reduce drop-off after an interruption.
- Completing meaningful study on more than one day is a stronger signal than opening a notification.

## Limitation

This strategy is based on the information provided in the assignment, exploration of the NPrep app, and product hypotheses. Direct user interviews and internal engagement data were not available. The hypotheses should be validated through user research and product analytics before implementation.

## Seven-day journey

The journey is a behaviour-based loop. It is not a rigid sequence of feature tours.

### Day 1 – Understand the barrier

Ask: “What made it difficult to continue your preparation?”

Options:
- I couldn't find enough time.
- I wasn't sure what to study next.
- I lost motivation.
- I'm preparing using another platform.
- I'm still exploring my exam options.

Also collect a comfortable study duration and a preferred study time.

### Day 2 – Make restarting easy

Recommend one short activity using existing free resources, such as Daily Quiz, QBank practice, a free video, or an available free test. Match the activity to the user’s barrier, preparation goal, and available time.

### Day 3 – Build a routine

Use the preferred study time collected earlier. Show a reminder and a direct link to the relevant study activity.

### Day 4 – Show progress

Show progress from recorded prototype activity: questions attempted, topics practised, activities completed, and study days. Do not display fabricated real-world user statistics.

### Day 5 – Flexible restart

If the user misses a session, show: “Missed a day? That's okay. You can start again today.” Offer one manageable activity. Do not use a punishment-based streak.

### Day 6 – Reinforce learning

Suggest a short preparation challenge using existing free resources, relevant to the user’s preparation goal.

### Day 7 – Weekly recap

Show active study days, questions attempted, and activities completed, using only metrics supported by recorded prototype interactions. Encourage the user to continue the following week.

## Behaviour rules

- If the user opens a notification and does not complete an activity, offer a smaller activity.
- If the user completes an activity, encourage the next relevant activity.
- If the user misses a day, offer a flexible restart.
- If the user becomes active again, reduce or stop comeback reminders.
- If the user is already active, do not continue showing unnecessary reactivation messages.

## Success metrics

**Primary metric**
Percentage of targeted dormant free users who return and complete meaningful study activities across multiple days.

**Supporting metrics**
- Comeback rate.
- First meaningful study action rate.
- Active study days.
- Day 7 retention.

Notification clicks are tracked separately from actual study activity. A click shows interest. A completed quiz, QBank question, free video, or free test is the study signal.

## Prototype deliverable

A high-fidelity, mobile-first, clickable NPrep prototype that:

1. Recreates existing NPrep screens from the reference screenshots.
2. Demonstrates the proposed Study Restart Loop.
3. Simulates seven-day comeback notifications.
4. Responds to check-in choices, completed activities, missed days, and already-active users.
5. Distinguishes existing NPrep UI from proposed additions.

Real login, payments, push notifications, video playback, and test evaluation are out of scope.
