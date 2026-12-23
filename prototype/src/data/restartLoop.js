import { preparationGoals, reminderWindows } from './freeResources'

export const barriers = [
  { id: 'time', label: "I couldn't find enough time." },
  { id: 'next', label: "I wasn't sure what to study next." },
  { id: 'motivation', label: 'I lost motivation.' },
  { id: 'other-platform', label: "I'm preparing using another platform." },
  { id: 'exploring', label: "I'm still exploring my exam options." },
]

export const studyDurations = [
  { id: '5', label: '5 minutes', minutes: 5 },
  { id: '10', label: '10 minutes', minutes: 10 },
  { id: '15', label: '15 minutes', minutes: 15 },
  { id: '20', label: '20 minutes', minutes: 20 },
]

export const studyTimes = reminderWindows
export { preparationGoals }

export const activities = {
  quiz: {
    id: 'activity-quiz',
    type: 'quiz',
    title: 'Daily Quiz',
    durationLabel: 'About 5 minutes',
    topic: 'Daily Quiz',
    questionsAttempted: 1,
    to: '/quiz',
    resource: 'Existing Home Daily Quiz',
  },
  qbank: {
    id: 'activity-qbank',
    type: 'qbank',
    title: 'QBank practice',
    durationLabel: 'About 10 minutes',
    topic: 'Applied Anatomy',
    questionsAttempted: 1,
    to: '/qbank/applied-anatomy',
    resource: 'Existing free QBank topic',
  },
  video: {
    id: 'activity-video',
    type: 'video',
    title: 'Free video',
    durationLabel: 'About 15 minutes',
    topic: 'Nursing Foundation',
    questionsAttempted: 0,
    to: '/videos/foundation',
    resource: 'Existing free Videos lecture',
  },
  test: {
    id: 'activity-test',
    type: 'test',
    title: 'Free mini test',
    durationLabel: 'About 20 minutes',
    topic: 'Mini Test',
    questionsAttempted: 1,
    to: '/tests/mini-22',
    resource: 'Existing free Mini Test',
  },
}

export const dayRoutes = {
  1: '/comeback/check-in',
  2: '/comeback/activity',
  3: '/comeback/reminder',
  4: '/comeback/progress',
  5: '/comeback/restart',
  6: '/comeback/challenge',
  7: '/comeback/recap',
}

export const defaultJourney = {
  demoDay: 1,
  checkInComplete: false,
  barrier: null,
  studyDuration: null,
  studyTime: null,
  goal: null,
  openedDays: [],
  pendingIncomplete: false,
  activities: [],
  missedDay: false,
  alreadyActive: false,
}

export function barrierLabel(id) {
  return barriers.find((item) => item.id === id)?.label || 'Not selected yet'
}

export function durationLabel(id) {
  return studyDurations.find((item) => item.id === id)?.label || 'Not selected yet'
}

export function recommendActivity({ barrier, studyDuration, smaller = false, completedToday = false }) {
  if (smaller) {
    return {
      ...activities.quiz,
      reason: 'You opened the reminder without finishing a session, so this shorter Daily Quiz is ready.',
    }
  }

  if (completedToday) {
    const next = barrier === 'next' || studyDuration === '10' ? activities.video : activities.qbank
    return {
      ...next,
      reason: 'You completed a study activity. Here is the next short session using an existing free resource.',
    }
  }

  const minutes = Number(studyDuration || 10)

  if (barrier === 'time' || minutes <= 5) {
    return {
      ...activities.quiz,
      reason: 'This short Daily Quiz fits a limited study window and uses an existing NPrep quiz.',
    }
  }

  if (barrier === 'next') {
    return {
      ...activities.qbank,
      reason: 'A free QBank topic gives a clear next practice step without creating a new study plan.',
    }
  }

  if (barrier === 'motivation') {
    return minutes >= 15
      ? {
          ...activities.video,
          reason: 'A short free lecture can make restarting feel lighter than a full study session.',
        }
      : {
          ...activities.quiz,
          reason: 'A Daily Quiz is a small first step after a motivation gap.',
        }
  }

  if (barrier === 'other-platform') {
    return minutes >= 20
      ? {
          ...activities.test,
          reason: 'A free mini test can sit alongside preparation on another platform.',
        }
      : {
          ...activities.qbank,
          reason: 'A short free QBank set can complement study on another platform.',
        }
  }

  if (barrier === 'exploring') {
    return {
      ...activities.video,
      reason: 'A free lecture lets you explore NPrep content while exam options are still open.',
    }
  }

  if (minutes <= 10) return { ...activities.qbank, reason: 'This QBank practice matches the selected study duration.' }
  if (minutes <= 15) return { ...activities.video, reason: 'This free video matches the selected study duration.' }
  return { ...activities.test, reason: 'This free mini test matches the selected study duration.' }
}

export function getJourneyMetrics(activitiesList) {
  const studyDays = [...new Set(activitiesList.map((item) => item.day))].sort((a, b) => a - b)
  const topics = [...new Set(activitiesList.map((item) => item.topic).filter(Boolean))]
  const questionsAttempted = activitiesList.reduce((sum, item) => sum + (item.questionsAttempted || 0), 0)

  return {
    studyDays: studyDays.length,
    studyDayList: studyDays,
    topicsPractised: topics.length,
    topics,
    activitiesCompleted: activitiesList.length,
    questionsAttempted,
  }
}

export function remindersReduced(activitiesList) {
  return getJourneyMetrics(activitiesList).studyDays >= 2
}

export function getNotification(day, journey) {
  const reduced = remindersReduced(journey.activities)
  const completedToday = journey.activities.some((item) => item.day === day)

  if (journey.alreadyActive) {
    return {
      day,
      title: 'NPrep',
      body: 'You are already studying. Comeback reminders are paused.',
      to: '/home',
      paused: true,
    }
  }

  if (journey.missedDay && day !== 1 && day !== 7) {
    return {
      day,
      title: 'NPrep',
      body: "Missed a day? That's okay. You can start again today.",
      to: '/comeback/restart',
      paused: false,
    }
  }

  if (journey.pendingIncomplete && (day === 2 || day === 3 || day === 6)) {
    return {
      day,
      title: 'NPrep',
      body: 'A smaller activity is ready if you have a few minutes.',
      to: '/comeback/activity',
      paused: false,
    }
  }

  if (completedToday && day < 7) {
    return {
      day,
      title: 'NPrep',
      body: 'Nice work. Here is the next short activity when you are ready.',
      to: dayRoutes[day],
      paused: false,
    }
  }

  const defaults = {
    1: {
      body: 'What made it difficult to continue your preparation?',
      to: '/comeback/check-in',
    },
    2: {
      body: 'Ready for a short restart? One small study activity is waiting for you.',
      to: '/comeback/activity',
    },
    3: {
      body: journey.studyTime
        ? `It's ${journey.studyTime.toLowerCase()}. Continue with a short session.`
        : 'Return at your preferred study time and continue with a short session.',
      to: '/comeback/reminder',
    },
    4: {
      body: 'See the progress from the study activity recorded in this prototype.',
      to: '/comeback/progress',
    },
    5: {
      body: "Missed a day? That's okay. You can start again today.",
      to: '/comeback/restart',
    },
    6: {
      body: 'Try a short preparation challenge using free NPrep resources.',
      to: '/comeback/challenge',
    },
    7: {
      body: 'Here is your weekly recap. Ready to continue next week?',
      to: '/comeback/recap',
    },
  }

  if (reduced && day >= 3 && day <= 6) {
    return {
      day,
      title: 'NPrep',
      body: 'You have studied on more than one day. Comeback reminders are lighter now.',
      to: dayRoutes[day],
      paused: false,
    }
  }

  return {
    day,
    title: 'NPrep',
    paused: false,
    ...defaults[day],
  }
}

export function getAllNotifications(journey) {
  return [1, 2, 3, 4, 5, 6, 7].map((day) => getNotification(day, journey))
}
