import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { FreeBadge, PaidBadge, ProposedTag } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'
import { featuredQuestion, qbankSubjects } from '../../data/qbank'

export default function QBankScreen() {
  const navigate = useNavigate()
  const { isComeback } = usePrototype()
  const [freeOnly, setFreeOnly] = useState(false)

  const visibleSubjects = useMemo(
    () => (isComeback && freeOnly ? qbankSubjects.filter((subject) => subject.isFree) : qbankSubjects),
    [freeOnly, isComeback],
  )

  return (
    <Screen className="page-pattern">
      <header className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-2">
          <h1 className="text-[22px] font-bold">Question Bank</h1>
          <span className="flex h-5 w-5 items-center justify-center rounded-full border border-slate-300 text-[11px] text-slate-500">
            i
          </span>
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          <Icon name="search" />
          <Icon name="filter" />
        </div>
      </header>

      <section className="px-4">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-[17px] font-bold leading-snug">{featuredQuestion.title}</h2>
              </div>
              <p className="mt-1 text-xs text-muted">{featuredQuestion.meta}</p>
              {isComeback ? (
                <div className="mt-2 flex items-center gap-2">
                  <FreeBadge />
                  <span className="text-[11px] text-emerald-700">{featuredQuestion.freeCount}</span>
                </div>
              ) : null}
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-2xl">🧍</div>
              <SaveButton
                item={{
                  id: featuredQuestion.id,
                  type: 'qbank',
                  title: featuredQuestion.title,
                  to: '/qbank/applied-anatomy',
                }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('/qbank/applied-anatomy')}
            className="mt-4 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            Start Attempt
          </button>
        </div>
      </section>

      <section className="mt-3 grid grid-cols-2 gap-3 px-4">
        <button type="button" className="rounded-2xl bg-white p-4 text-center shadow-sm">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center text-nprep">
            <Icon name="bookmark" />
          </div>
          <p className="text-sm font-semibold">Revision List</p>
        </button>
        <button type="button" className="rounded-2xl bg-white p-4 text-center shadow-sm">
          <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center text-nprep">
            <Icon name="tests" />
          </div>
          <p className="text-sm font-semibold">Subject PYQs</p>
        </button>
      </section>

      <section className="mt-5 px-4 pb-6">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm text-muted">All Subjects (E6)</p>
          {isComeback ? <ProposedTag /> : null}
        </div>
        {isComeback ? (
          <div className="mb-3 flex gap-2">
            <button
              type="button"
              onClick={() => setFreeOnly(false)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                !freeOnly ? 'bg-nprep text-white' : 'bg-white text-slate-600'
              }`}
            >
              All subjects
            </button>
            <button
              type="button"
              onClick={() => setFreeOnly(true)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                freeOnly ? 'bg-nprep text-white' : 'bg-white text-slate-600'
              }`}
            >
              Free topics
            </button>
          </div>
        ) : null}
        <div className="space-y-3">
          {visibleSubjects.map((subject) => {
            const index = qbankSubjects.findIndex((item) => item.id === subject.id)
            return (
              <div
                key={subject.id}
                className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/qbank/${subject.id}`)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-lg">
                    {['🧍', '🧠', '👥', '🫀', '🦠', '🥗', '⚗️', '🏥'][index]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold">{subject.name}</p>
                      {isComeback ? subject.isFree ? <FreeBadge /> : <PaidBadge /> : null}
                    </div>
                    <p className="text-xs text-muted">{subject.meta}</p>
                    {isComeback && subject.freeCount ? (
                      <p className="text-[11px] font-semibold text-emerald-700">{subject.freeCount}</p>
                    ) : null}
                  </div>
                </button>
                <SaveButton
                  item={{
                    id: `qbank-${subject.id}`,
                    type: 'qbank',
                    title: subject.name,
                    to: `/qbank/${subject.id}`,
                  }}
                />
                <Icon name="chevron" className="h-4 w-4 text-slate-400" />
              </div>
            )
          })}
        </div>
      </section>
    </Screen>
  )
}
