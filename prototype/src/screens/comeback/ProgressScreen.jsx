import { useNavigate } from 'react-router-dom'
import { ComebackShell, MetricCard } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'
import { scheduleSummary } from '../../data/restartLoop'

export default function ProgressScreen() {
  const navigate = useNavigate()
  const { metrics, journey } = usePrototype()

  return (
    <ComebackShell title="Your progress" eyebrow="Day 4 · Proposed progress" day={4}>
      <p className="mb-4 text-sm text-muted">
        These numbers come only from study actions recorded in this prototype session.
      </p>
      <div className="grid grid-cols-2 gap-3">
        <MetricCard label="Questions attempted" value={metrics.questionsAttempted} />
        <MetricCard label="Topics practised" value={metrics.topicsPractised} />
        <MetricCard label="Activities completed" value={metrics.activitiesCompleted} />
        <MetricCard label="Study days" value={metrics.studyDays} />
      </div>
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold">Recorded topics</p>
        {metrics.topics.length ? (
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            {metrics.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">No study activity has been recorded yet.</p>
        )}
        {journey.activities.length ? (
          <p className="mt-3 text-xs text-muted">
            Latest activity: {journey.activities[journey.activities.length - 1].title}
          </p>
        ) : null}
      </div>
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold">Current work schedule</p>
        <p className="mt-2 text-sm text-slate-600">{scheduleSummary(journey)}</p>
        <p className="mt-1 text-sm text-muted">Preferred study time: {journey.studyTime || 'Not selected yet'}</p>
        <button
          type="button"
          onClick={() => navigate('/comeback/schedule', { state: { from: '/comeback/progress' } })}
          className="mt-4 w-full rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-700"
        >
          Update Work Schedule
        </button>
      </div>
    </ComebackShell>
  )
}
