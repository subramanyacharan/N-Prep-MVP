import { useNavigate } from 'react-router-dom'
import { usePrototype } from '../../context/PrototypeContext'
import { dayRoutes } from '../../data/restartLoop'

const days = [1, 2, 3, 4, 5, 6, 7]

export function DemoRail() {
  const navigate = useNavigate()
  const {
    mode,
    setMode,
    journey,
    setDemoDay,
    simulateMissedDay,
    simulateAlreadyActive,
    resetDemo,
    markOpenedWithoutActivity,
  } = usePrototype()

  function switchMode(nextMode) {
    setMode(nextMode)
    navigate(nextMode === 'comeback' ? '/lock' : '/home')
  }

  function openDay(day) {
    setDemoDay(day)
    navigate('/lock')
  }

  function openExperience(day) {
    setDemoDay(day)
    if (!journey.checkInComplete && day !== 1) {
      navigate('/comeback/check-in')
      return
    }
    navigate(dayRoutes[day])
  }

  return (
    <aside className="hidden w-[240px] shrink-0 flex-col gap-3 overflow-y-auto rounded-3xl bg-[#182233] p-4 text-white lg:flex">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Prototype view</p>
      <button
        type="button"
        onClick={() => switchMode('current')}
        className={`rounded-2xl px-3 py-3 text-left text-sm font-semibold ${
          mode === 'current' ? 'bg-white text-slate-900' : 'bg-white/5 text-slate-200'
        }`}
      >
        Current app
      </button>
      <button
        type="button"
        onClick={() => switchMode('comeback')}
        className={`rounded-2xl px-3 py-3 text-left text-sm font-semibold ${
          mode === 'comeback' ? 'bg-nprep text-white' : 'bg-white/5 text-slate-200'
        }`}
      >
        Comeback experience
      </button>

      {mode === 'comeback' ? (
        <>
          <p className="pt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">Study Restart Loop</p>
          <button
            type="button"
            onClick={() => {
              markOpenedWithoutActivity()
              navigate('/lock')
            }}
            className="rounded-2xl bg-white/5 px-3 py-2 text-left text-sm font-semibold text-slate-200"
          >
            Open lock screen
          </button>
          <div className="grid grid-cols-4 gap-2">
            {days.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => openDay(day)}
                className={`rounded-xl py-2 text-xs font-semibold ${
                  journey.demoDay === day ? 'bg-nprep text-white' : 'bg-white/5 text-slate-200'
                }`}
              >
                D{day}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => openExperience(journey.demoDay)}
            className="rounded-2xl bg-white/5 px-3 py-2 text-left text-sm font-semibold text-slate-200"
          >
            Open Day {journey.demoDay} experience
          </button>
          <button
            type="button"
            onClick={() => {
              simulateMissedDay()
              navigate('/lock')
            }}
            className="rounded-2xl bg-white/5 px-3 py-2 text-left text-sm font-semibold text-slate-200"
          >
            Simulate missed day
          </button>
          <button
            type="button"
            onClick={() => {
              simulateAlreadyActive()
              navigate('/lock')
            }}
            className="rounded-2xl bg-white/5 px-3 py-2 text-left text-sm font-semibold text-slate-200"
          >
            Simulate already active
          </button>
          <button
            type="button"
            onClick={() => {
              resetDemo()
              navigate('/lock')
            }}
            className="rounded-2xl bg-white/5 px-3 py-2 text-left text-sm font-semibold text-slate-200"
          >
            Reset demo
          </button>
        </>
      ) : null}

      <p className="text-xs leading-relaxed text-slate-400">
        Current app shows the recreated NPrep screens. Comeback experience demonstrates the proposed 7-Day
        Study Restart Loop with simulated notifications.
      </p>
    </aside>
  )
}
