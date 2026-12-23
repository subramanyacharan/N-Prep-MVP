import { useNavigate } from 'react-router-dom'
import { DemoRail } from './DemoRail'
import { StatusBar } from './StatusBar'
import { usePrototype } from '../../context/PrototypeContext'

const days = [1, 2, 3, 4, 5, 6, 7]

export function PhoneFrame({ children, time, lock = false }) {
  const navigate = useNavigate()
  const {
    mode,
    setMode,
    journey,
    setDemoDay,
    markOpenedWithoutActivity,
    simulateMissedDay,
    simulateAlreadyActive,
    resetDemo,
  } = usePrototype()

  function switchMode(nextMode) {
    setMode(nextMode)
    navigate(nextMode === 'comeback' ? '/lock' : '/home')
  }

  return (
    <div className="flex h-screen items-center justify-center gap-5 bg-[#0f1724] p-3">
      <DemoRail />
      <div className="flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => switchMode('current')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              mode === 'current' ? 'bg-white text-slate-900' : 'bg-white/10 text-white'
            }`}
          >
            Current app
          </button>
          <button
            type="button"
            onClick={() => switchMode('comeback')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              mode === 'comeback' ? 'bg-nprep text-white' : 'bg-white/10 text-white'
            }`}
          >
            Comeback experience
          </button>
          {mode === 'comeback' ? (
            <button
              type="button"
              onClick={() => {
                markOpenedWithoutActivity()
                navigate('/lock')
              }}
              className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white"
            >
              Notifications
            </button>
          ) : null}
        </div>
        {mode === 'comeback' ? (
          <div className="flex max-w-[390px] flex-wrap justify-center gap-1.5 lg:hidden">
            {days.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => {
                  setDemoDay(day)
                  navigate('/lock')
                }}
                className={`rounded-full px-2 py-1 text-[11px] font-semibold ${
                  journey.demoDay === day ? 'bg-nprep text-white' : 'bg-white/10 text-white'
                }`}
              >
                D{day}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                simulateMissedDay()
                navigate('/lock')
              }}
              className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-semibold text-white"
            >
              Missed day
            </button>
            <button
              type="button"
              onClick={() => {
                simulateAlreadyActive()
                navigate('/lock')
              }}
              className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-semibold text-white"
            >
              Already active
            </button>
            <button
              type="button"
              onClick={() => {
                resetDemo()
                navigate('/lock')
              }}
              className="rounded-full bg-white/10 px-2 py-1 text-[11px] font-semibold text-white"
            >
              Reset
            </button>
          </div>
        ) : null}
        <div
          className={`relative h-[min(844px,calc(100vh-120px))] w-[min(390px,calc(100vw-24px))] overflow-hidden rounded-[36px] border-[10px] border-[#1b2433] shadow-2xl lg:h-[min(844px,calc(100vh-24px))] ${
            lock ? 'bg-[#101826]' : 'bg-page'
          }`}
        >
          <div className={`absolute inset-x-0 top-0 z-30 ${lock ? 'bg-[#101826]/90' : 'bg-page/90'}`}>
            <StatusBar time={time} tone={lock ? 'light' : 'dark'} />
          </div>
          <div className="h-full pt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
