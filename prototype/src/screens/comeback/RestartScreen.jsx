import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'
import { activities } from '../../data/restartLoop'

export default function RestartScreen() {
  const navigate = useNavigate()
  const { journey } = usePrototype()
  const activity = activities.quiz

  return (
    <ComebackShell title="Flexible restart" eyebrow="Day 5 · Proposed restart" day={5}>
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <h2 className="text-xl font-bold leading-snug">Missed a day? That's okay. You can start again today.</h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This restart does not use a streak or a penalty. One manageable activity is enough to continue.
        </p>
        {journey.missedDay ? (
          <p className="mt-3 rounded-2xl bg-blue-50 px-3 py-2 text-sm text-nprep">
            A missed day is currently simulated for this demo.
          </p>
        ) : null}
        <div className="mt-4 rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-muted">Manageable activity</p>
          <p className="mt-1 font-semibold">{activity.title}</p>
          <p className="text-sm text-muted">{activity.durationLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate(activity.to)}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Start again today
        </button>
      </div>
    </ComebackShell>
  )
}
