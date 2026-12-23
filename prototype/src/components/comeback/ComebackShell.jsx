import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../layout/Screen'
import { ProposedTag } from '../ui/FreeBadge'
import { Icon } from '../ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'

export function ComebackShell({ title, eyebrow, day, children }) {
  const navigate = useNavigate()
  const { journey, markOpenedWithoutActivity, setDemoDay } = usePrototype()

  useEffect(() => {
    if (day && journey.demoDay !== day) setDemoDay(day)
  }, [day, journey.demoDay, setDemoDay])

  function backToNotifications() {
    markOpenedWithoutActivity()
    navigate('/lock')
  }

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <button type="button" onClick={backToNotifications} aria-label="Back to notifications">
            <Icon name="back" />
          </button>
          <div>
            <p className="text-[11px] font-semibold text-nprep">{eyebrow || `Day ${journey.demoDay}`}</p>
            <h1 className="text-lg font-bold">{title}</h1>
          </div>
        </div>
        <ProposedTag />
      </header>
      <div className="px-4 pb-8">{children}</div>
      <div className="px-4 pb-6">
        <button
          type="button"
          onClick={backToNotifications}
          className="w-full rounded-full bg-white py-3 text-sm font-semibold text-nprep shadow-sm"
        >
          Back to notifications
        </button>
      </div>
    </Screen>
  )
}

export function MetricCard({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-2xl font-extrabold text-nprep">{value}</p>
      <p className="mt-1 text-xs text-muted">{label}</p>
    </div>
  )
}
