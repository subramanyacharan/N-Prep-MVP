import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { FreeBadge } from '../../components/ui/FreeBadge'
import { usePrototype } from '../../context/PrototypeContext'
import { barrierLabel, durationLabel, scheduleSummary } from '../../data/restartLoop'

export default function ActivityScreen() {
  const navigate = useNavigate()
  const { journey, completedToday, getRecommendedActivity } = usePrototype()
  const activity = getRecommendedActivity()

  return (
    <ComebackShell
      title="Today’s short activity"
      eyebrow={`Day ${journey.demoDay} · Proposed recommendation`}
      day={journey.demoDay === 1 ? 2 : journey.demoDay}
    >
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <FreeBadge />
          <p className="text-xs text-muted">{activity.resource}</p>
        </div>
        <h2 className="mt-3 text-xl font-bold">{activity.title}</h2>
        <p className="mt-1 text-sm text-muted">{activity.durationLabel}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{activity.reason}</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Barrier</dt>
            <dd className="text-right font-medium">{barrierLabel(journey.barrier)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Study duration</dt>
            <dd className="font-medium">{durationLabel(journey.studyDuration)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Goal</dt>
            <dd className="font-medium">{journey.goal || 'Not selected yet'}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Work schedule</dt>
            <dd className="text-right font-medium">{scheduleSummary(journey)}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted">Preferred study time</dt>
            <dd className="font-medium">{journey.studyTime || 'Not selected yet'}</dd>
          </div>
        </dl>
        {completedToday ? (
          <p className="mt-4 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
            A study activity is already recorded for this demo day.
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => navigate(activity.to)}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Start this activity
        </button>
      </div>
    </ComebackShell>
  )
}
