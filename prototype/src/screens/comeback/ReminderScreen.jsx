import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'
import {
  needsShiftChangeFrequency,
  reminderBehaviourNote,
  scheduleSummary,
} from '../../data/restartLoop'

export default function ReminderScreen() {
  const navigate = useNavigate()
  const { journey, getRecommendedActivity, reducedReminders } = usePrototype()
  const activity = getRecommendedActivity()
  const canUpdateAvailability = needsShiftChangeFrequency(journey.workSchedule)

  return (
    <ComebackShell title="Study reminder" eyebrow="Day 3 · Proposed reminder" day={3}>
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <p className="text-sm text-muted">Preferred study time</p>
        <h2 className="mt-1 text-2xl font-bold">{journey.studyTime || 'Not selected yet'}</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{reminderBehaviourNote(journey)}</p>
        <div className="mt-4 rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-muted">Work schedule</p>
          <p className="mt-1 text-sm font-semibold">{scheduleSummary(journey)}</p>
        </div>
        {reducedReminders ? (
          <p className="mt-3 rounded-2xl bg-blue-50 px-3 py-2 text-sm text-nprep">
            You have studied on more than one day, so later comeback reminders stay lighter.
          </p>
        ) : null}
        <div className="mt-4 rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-muted">Direct link</p>
          <p className="mt-1 font-semibold">{activity.title}</p>
          <p className="text-sm text-muted">{activity.topic}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate(activity.to)}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Open today’s activity
        </button>
        {canUpdateAvailability ? (
          <button
            type="button"
            onClick={() => navigate('/comeback/schedule', { state: { from: '/comeback/reminder' } })}
            className="mt-3 w-full rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-700"
          >
            Update availability
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('/comeback/schedule', { state: { from: '/comeback/reminder' } })}
            className="mt-3 w-full rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-700"
          >
            Update work schedule
          </button>
        )}
      </div>
    </ComebackShell>
  )
}
