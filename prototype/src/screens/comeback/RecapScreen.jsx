import { useNavigate } from 'react-router-dom'
import { ComebackShell, MetricCard } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'

export default function RecapScreen() {
  const navigate = useNavigate()
  const { metrics } = usePrototype()

  return (
    <ComebackShell title="Weekly recap" eyebrow="Day 7 · Proposed recap" day={7}>
      <p className="mb-4 text-sm text-muted">
        This recap uses only study activity recorded in this prototype. Notification opens are not counted as
        study.
      </p>
      <div className="grid grid-cols-1 gap-3">
        <MetricCard label="Active study days" value={metrics.studyDays} />
        <MetricCard label="Questions attempted" value={metrics.questionsAttempted} />
        <MetricCard label="Activities completed" value={metrics.activitiesCompleted} />
      </div>
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold">Continue next week</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          You can keep using the same free NPrep resources for short study sessions. Super Mode remains the
          existing daily plan if you want a fuller schedule later.
        </p>
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Continue preparation
        </button>
      </div>
    </ComebackShell>
  )
}
