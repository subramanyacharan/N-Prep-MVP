import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { usePrototype } from '../../context/PrototypeContext'
import { getAllNotifications } from '../../data/restartLoop'

export default function LockScreen() {
  const navigate = useNavigate()
  const { isComeback, journey, setDemoDay, openNotification, reducedReminders } = usePrototype()
  const notifications = getAllNotifications(journey)

  if (!isComeback) {
    return (
      <Screen nav={false} className="bg-[#101826] text-white">
        <div className="px-5 pt-16 text-center">
          <p className="text-sm text-slate-300">Comeback notifications are shown in Comeback experience mode.</p>
          <button
            type="button"
            onClick={() => navigate('/home')}
            className="mt-6 rounded-full bg-nprep px-5 py-3 text-sm font-semibold"
          >
            Open current app
          </button>
        </div>
      </Screen>
    )
  }

  function openDay(notification) {
    setDemoDay(notification.day)
    openNotification(notification.day)
    if (!journey.checkInComplete && notification.day !== 1 && !journey.alreadyActive) {
      navigate('/comeback/check-in')
      return
    }
    navigate(notification.to)
  }

  return (
    <Screen nav={false} className="bg-[#101826] text-white">
      <div className="px-5 pb-8 pt-8">
        <p className="text-center text-5xl font-light tracking-tight">10:32</p>
        <p className="mt-1 text-center text-sm text-slate-300">Wednesday, 23 December</p>
        <p className="mt-6 text-center text-xs uppercase tracking-wide text-slate-400">
          Simulated notifications
        </p>

        {journey.alreadyActive ? (
          <div className="mt-4 rounded-3xl bg-white/10 p-4 text-sm text-slate-100">
            You are already studying. Comeback reminders are paused.
          </div>
        ) : null}

        {reducedReminders && !journey.alreadyActive ? (
          <div className="mt-4 rounded-3xl bg-white/10 p-4 text-sm text-slate-100">
            Study activity was recorded on more than one day. Later comeback reminders are lighter.
          </div>
        ) : null}

        <div className="mt-4 space-y-3">
          {notifications.map((notification) => (
            <button
              key={notification.day}
              type="button"
              onClick={() => openDay(notification)}
              className={`w-full rounded-3xl p-4 text-left ${
                journey.demoDay === notification.day ? 'bg-white text-ink' : 'bg-white/10 text-white'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide opacity-70">
                <span>NPrep · Day {notification.day}</span>
                <span>now</span>
              </div>
              <p className="mt-2 text-sm font-medium leading-snug">{notification.body}</p>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('/home')}
          className="mt-5 w-full rounded-full bg-white/10 py-3 text-sm font-semibold"
        >
          Open NPrep without a notification
        </button>
      </div>
    </Screen>
  )
}
