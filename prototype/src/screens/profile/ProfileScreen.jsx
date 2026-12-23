import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'
import { scheduleSummary } from '../../data/restartLoop'

export default function ProfileScreen() {
  const navigate = useNavigate()
  const { user, isComeback, journey } = usePrototype()

  return (
    <Screen nav={false} className="bg-[#f4f7fb]">
      <header className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate('/home')}>
            <Icon name="back" />
          </button>
          <h1 className="text-lg font-bold">Profile</h1>
        </div>
        <Icon name="settings" className="h-5 w-5 text-slate-500" />
      </header>

      <section className="mx-4 mt-2 flex items-center gap-3 rounded-3xl bg-white p-4 shadow-sm">
        <Avatar name={user.name} size={56} />
        <div className="flex-1">
          <p className="font-bold">{user.name}</p>
          <p className="text-xs text-muted">{user.phone}</p>
          <p className="text-xs text-nprep">
            {user.degree} {user.status}
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/profile/edit')}
          className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-500"
        >
          Edit
        </button>
      </section>

      <section className="mx-4 mt-3 grid grid-cols-3 gap-2 rounded-3xl bg-white p-4 text-center shadow-sm">
        {['Share App', 'My Queries', 'Support'].map((item) => (
          <div key={item} className="text-xs font-medium text-slate-600">
            {item}
          </div>
        ))}
      </section>

      {isComeback ? (
        <>
          <button
            type="button"
            onClick={() => navigate('/saved')}
            className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-3xl bg-white p-4 text-left shadow-sm"
          >
            <div>
              <p className="font-semibold">My Saved Resources</p>
              <p className="text-xs text-muted">Proposed Save for Later</p>
            </div>
            <Icon name="chevron" className="h-4 w-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/comeback/progress')}
            className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-3xl bg-white p-4 text-left shadow-sm"
          >
            <div>
              <p className="font-semibold">Study Restart progress</p>
              <p className="text-xs text-muted">Proposed progress from recorded activity</p>
            </div>
            <Icon name="chevron" className="h-4 w-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/comeback/schedule', { state: { from: '/profile' } })}
            className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-3xl bg-white p-4 text-left shadow-sm"
          >
            <div>
              <p className="font-semibold">Update Work Schedule</p>
              <p className="text-xs text-muted">{scheduleSummary(journey)}</p>
            </div>
            <Icon name="chevron" className="h-4 w-4 text-slate-400" />
          </button>
        </>
      ) : null}

      <section className="mx-4 mt-3 rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center gap-2">
          <p className="font-bold">NPrep</p>
          <span className="rounded bg-nprep px-1.5 py-0.5 text-[10px] font-bold text-white">PASS</span>
        </div>
        <p className="text-xs text-muted">Your free content usage</p>
        <UsageRow label="Video time" value={`${user.usage.videoTime.used}/${user.usage.videoTime.total}min`} width="4%" />
        <UsageRow
          label="Test Attempted"
          value={`${user.usage.testsAttempted.used}/${user.usage.testsAttempted.total}`}
          width="10%"
        />
        <UsageRow
          label="QBank Solved"
          value={`${user.usage.qbankSolved.used}/${user.usage.qbankSolved.total}`}
          width="8%"
        />
      </section>

      <div className="px-4 pt-10">
        <button
          type="button"
          onClick={() => navigate('/buy')}
          className="w-full rounded-full bg-nprep py-3.5 text-sm font-semibold text-white"
        >
          Explore NPrep GOLD
        </button>
      </div>
    </Screen>
  )
}

function UsageRow({ label, value, width }) {
  return (
    <div className="mt-4">
      <div className="mb-1 flex justify-between text-sm">
        <span>{label}</span>
        <span className="text-muted">{value}</span>
      </div>
      <div className="h-1.5 rounded-full bg-slate-100">
        <div className="h-1.5 rounded-full bg-nprep" style={{ width }} />
      </div>
    </div>
  )
}
