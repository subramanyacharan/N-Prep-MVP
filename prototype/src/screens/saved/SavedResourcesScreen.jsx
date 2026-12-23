import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { ProposedTag } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'

const groups = [
  { type: 'video', label: 'Videos' },
  { type: 'qbank', label: 'QBank' },
  { type: 'test', label: 'Tests' },
]

export default function SavedResourcesScreen() {
  const navigate = useNavigate()
  const { isComeback, saved } = usePrototype()

  if (!isComeback) {
    return (
      <Screen nav={false} className="page-pattern">
        <header className="flex items-center gap-3 px-4 py-2">
          <button type="button" onClick={() => navigate('/home')}>
            <Icon name="back" />
          </button>
          <h1 className="text-lg font-bold">Saved resources</h1>
        </header>
        <p className="px-4 text-sm text-muted">Save for Later is part of the comeback experience.</p>
      </Screen>
    )
  }

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate(-1)}>
            <Icon name="back" />
          </button>
          <h1 className="text-lg font-bold">My Saved Resources</h1>
        </div>
        <ProposedTag />
      </header>

      {saved.length === 0 ? (
        <section className="mx-4 mt-6 rounded-3xl bg-white p-5 text-center shadow-sm">
          <p className="font-semibold">No saved resources yet</p>
          <p className="mt-2 text-sm text-muted">
            Save useful videos, QBank topics, and tests, then revisit them here whenever you are ready.
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <button type="button" onClick={() => navigate('/videos')} className="rounded-2xl bg-blue-50 py-3 text-xs font-semibold text-nprep">
              Videos
            </button>
            <button type="button" onClick={() => navigate('/qbank')} className="rounded-2xl bg-blue-50 py-3 text-xs font-semibold text-nprep">
              QBank
            </button>
            <button type="button" onClick={() => navigate('/tests')} className="rounded-2xl bg-blue-50 py-3 text-xs font-semibold text-nprep">
              Tests
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-5 px-4 pb-6">
          {groups.map((group) => {
            const items = saved.filter((item) => item.type === group.type)
            if (!items.length) return null
            return (
              <section key={group.type}>
                <p className="mb-2 text-sm text-muted">{group.label}</p>
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
                      <button
                        type="button"
                        onClick={() => navigate(item.to)}
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-sm font-semibold">{item.title}</p>
                        <p className="text-xs text-muted">Tap to reopen</p>
                      </button>
                      <SaveButton item={item} />
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}
    </Screen>
  )
}
