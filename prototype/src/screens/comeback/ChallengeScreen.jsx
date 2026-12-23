import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { FreeBadge } from '../../components/ui/FreeBadge'
import { usePrototype } from '../../context/PrototypeContext'
import { activities } from '../../data/restartLoop'

export default function ChallengeScreen() {
  const navigate = useNavigate()
  const { journey } = usePrototype()
  const challenge = activities.qbank

  return (
    <ComebackShell title="Short challenge" eyebrow="Day 6 · Proposed challenge" day={6}>
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <FreeBadge />
          <p className="text-xs text-muted">{challenge.resource}</p>
        </div>
        <h2 className="mt-3 text-xl font-bold">Answer one free QBank question</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          This challenge uses an existing free QBank topic and stays relevant to{' '}
          {journey.goal || 'your preparation'}. It is a short practice step that uses existing free resources.
        </p>
        <div className="mt-4 rounded-2xl bg-slate-50 p-3">
          <p className="text-xs text-muted">Challenge activity</p>
          <p className="mt-1 font-semibold">{challenge.topic}</p>
          <p className="text-sm text-muted">{challenge.durationLabel}</p>
        </div>
        <button
          type="button"
          onClick={() => navigate(challenge.to)}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Start the challenge
        </button>
      </div>
    </ComebackShell>
  )
}
