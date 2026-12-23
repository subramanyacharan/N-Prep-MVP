import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { currentUser } from '../data/user'
import {
  defaultJourney,
  getJourneyMetrics,
  normalizeScheduleFields,
  recommendActivity,
  remindersReduced,
} from '../data/restartLoop'

const STORAGE_KEY = 'nprep-prototype-state'
const PrototypeContext = createContext(null)

function readStoredState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function mergeJourney(storedJourney) {
  return {
    ...defaultJourney,
    ...storedJourney,
    openedDays: storedJourney?.openedDays || [],
    activities: storedJourney?.activities || [],
  }
}

export function PrototypeProvider({ children }) {
  const stored = readStoredState()
  const [mode, setMode] = useState(stored?.mode || 'comeback')
  const [videoMode, setVideoMode] = useState('exam')
  const [user, setUser] = useState({
    ...currentUser,
    goal: stored?.user?.goal || stored?.journey?.goal || null,
    reminderTime: stored?.user?.reminderTime || stored?.journey?.studyTime || null,
    ...stored?.user,
  })
  const [saved, setSaved] = useState(stored?.saved || [])
  const [journey, setJourney] = useState(mergeJourney(stored?.journey))

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        mode,
        user: { goal: user.goal, reminderTime: user.reminderTime },
        saved,
        journey,
      }),
    )
  }, [mode, user.goal, user.reminderTime, saved, journey])

  const value = useMemo(() => {
    const isComeback = mode === 'comeback'
    const metrics = getJourneyMetrics(journey.activities)
    const completedToday = journey.activities.some((item) => item.day === journey.demoDay)
    const reducedReminders = remindersReduced(journey.activities)

    function isSaved(id) {
      return saved.some((item) => item.id === id)
    }

    function toggleSave(item) {
      setSaved((current) =>
        current.some((savedItem) => savedItem.id === item.id)
          ? current.filter((savedItem) => savedItem.id !== item.id)
          : [...current, item],
      )
    }

    function setDemoDay(day) {
      setJourney((current) => ({ ...current, demoDay: day }))
    }

    function completeCheckIn({
      barrier,
      studyDuration,
      studyTime,
      goal,
      workSchedule,
      shiftTiming,
      customShiftTiming,
      shiftChangeFrequency,
    }) {
      const schedule = normalizeScheduleFields({
        workSchedule,
        shiftTiming,
        customShiftTiming,
        shiftChangeFrequency,
      })
      setUser((current) => ({ ...current, goal, reminderTime: studyTime }))
      setJourney((current) => ({
        ...current,
        checkInComplete: true,
        barrier,
        studyDuration,
        studyTime,
        goal,
        ...schedule,
        nextWeekScheduleAnswer: null,
        pendingIncomplete: false,
      }))
    }

    function updateWorkSchedule({
      workSchedule,
      shiftTiming,
      customShiftTiming,
      shiftChangeFrequency,
      studyTime,
    }) {
      const schedule = normalizeScheduleFields({
        workSchedule,
        shiftTiming,
        customShiftTiming,
        shiftChangeFrequency,
      })
      setUser((current) => ({ ...current, reminderTime: studyTime || current.reminderTime }))
      setJourney((current) => ({
        ...current,
        ...schedule,
        studyTime: studyTime || current.studyTime,
        nextWeekScheduleAnswer: 'updated',
      }))
    }

    function confirmNextWeekSchedule(answer) {
      setJourney((current) => ({
        ...current,
        nextWeekScheduleAnswer: answer,
        shiftChangeFrequency:
          answer === 'frequent' ? 'unpredictable' : current.shiftChangeFrequency,
      }))
    }

    function openNotification(day) {
      setJourney((current) => ({
        ...current,
        demoDay: day,
        openedDays: current.openedDays.includes(day) ? current.openedDays : [...current.openedDays, day],
      }))
    }

    function markOpenedWithoutActivity() {
      setJourney((current) => {
        const completed = current.activities.some((item) => item.day === current.demoDay)
        if (current.demoDay === 1 || completed || current.alreadyActive) return current
        if (!current.openedDays.includes(current.demoDay)) return current
        return { ...current, pendingIncomplete: true }
      })
    }

    function recordActivity(activity) {
      setJourney((current) => {
        const already = current.activities.some(
          (item) => item.id === activity.id && item.day === current.demoDay,
        )
        if (already) {
          return { ...current, pendingIncomplete: false, missedDay: false }
        }
        return {
          ...current,
          pendingIncomplete: false,
          missedDay: false,
          activities: [
            ...current.activities,
            {
              ...activity,
              day: current.demoDay,
            },
          ],
        }
      })
    }

    function simulateMissedDay() {
      setJourney((current) => ({
        ...current,
        missedDay: true,
        demoDay: 5,
        pendingIncomplete: false,
      }))
    }

    function simulateAlreadyActive() {
      setJourney((current) => ({
        ...current,
        alreadyActive: true,
        pendingIncomplete: false,
        missedDay: false,
      }))
    }

    function resetDemo() {
      setSaved([])
      setUser((current) => ({ ...current, goal: null, reminderTime: null }))
      setJourney(defaultJourney)
    }

    function getRecommendedActivity() {
      return recommendActivity({
        barrier: journey.barrier,
        studyDuration: journey.studyDuration,
        smaller: journey.pendingIncomplete,
        completedToday,
      })
    }

    return {
      mode,
      setMode,
      isComeback,
      user,
      setUser,
      videoMode,
      setVideoMode,
      saved,
      isSaved,
      toggleSave,
      journey,
      metrics,
      completedToday,
      reducedReminders,
      setDemoDay,
      completeCheckIn,
      updateWorkSchedule,
      confirmNextWeekSchedule,
      openNotification,
      markOpenedWithoutActivity,
      recordActivity,
      simulateMissedDay,
      simulateAlreadyActive,
      resetDemo,
      getRecommendedActivity,
    }
  }, [mode, user, videoMode, saved, journey])

  return <PrototypeContext.Provider value={value}>{children}</PrototypeContext.Provider>
}

export function usePrototype() {
  const context = useContext(PrototypeContext)
  if (!context) {
    throw new Error('usePrototype must be used within PrototypeProvider')
  }
  return context
}
