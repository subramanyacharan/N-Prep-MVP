import { useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { FreeBadge, PaidBadge, ProposedTag } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'
import {
  dailyOtherTests,
  dailyTestCurrent,
  liveTests,
  miniPastTests,
  miniTestCurrent,
  pyqTests,
  subjectTests,
  subjectYearFilters,
  testTabs,
} from '../../data/tests'

export default function TestsScreen() {
  const navigate = useNavigate()
  const { isComeback } = usePrototype()
  const [params, setParams] = useSearchParams()
  const activeTab = params.get('type') || 'live'
  const [year, setYear] = useState('all')
  const [freeOnly, setFreeOnly] = useState(false)

  const visibleSubjects = useMemo(() => {
    const byYear = year === 'all' ? subjectTests : subjectTests.filter((item) => item.year === year)
    return isComeback && freeOnly ? byYear.filter((item) => item.isFree) : byYear
  }, [year, isComeback, freeOnly])

  const visibleLive = isComeback && freeOnly ? liveTests.filter((item) => item.isFree) : liveTests
  const visibleMiniPast = isComeback && freeOnly ? miniPastTests.filter((item) => item.isFree) : miniPastTests
  const visibleDailyOther = isComeback && freeOnly ? dailyOtherTests.filter((item) => item.isFree) : dailyOtherTests
  const visiblePyq = isComeback && freeOnly ? pyqTests.filter((item) => item.isFree) : pyqTests
  const showMiniCurrent = !isComeback || !freeOnly || miniTestCurrent.isFree
  const showDailyCurrent = !isComeback || !freeOnly || dailyTestCurrent.isFree
  const liveTestOn = liveTests.some((test) => test.live)

  return (
    <Screen className="page-pattern">
      <header className="flex items-center justify-between px-4 py-2">
        <h1 className="text-[22px] font-bold">Tests</h1>
        <div className="flex items-center gap-3 text-slate-600">
          <Icon name="search" />
          <button type="button" onClick={() => isComeback && navigate('/saved')}>
            <Icon name="bookmark" />
          </button>
        </div>
      </header>

      <div className="flex gap-3 overflow-x-auto px-4 pb-3 pt-2 nprep-scroll">
        {testTabs.map((tab) => {
          const tabBadge =
            tab.id === 'daily' || tab.id === 'mini'
              ? 'FREE'
              : tab.id === 'live' && liveTestOn
                ? 'LIVE'
                : null

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setParams({ type: tab.id })}
              className="flex w-[68px] shrink-0 flex-col items-center gap-1"
            >
              <span
                className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ${
                  activeTab === tab.id ? 'ring-2 ring-nprep' : ''
                }`}
              >
                {tabBadge ? (
                  <span
                    className={`absolute -top-1.5 rounded-full px-1.5 py-px text-[8px] font-bold leading-none tracking-wide ${
                      tabBadge === 'LIVE' ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {tabBadge}
                  </span>
                ) : null}
                <Icon name="tests" className="h-5 w-5 text-nprep" />
              </span>
              <span className={`text-[11px] ${activeTab === tab.id ? 'font-semibold text-nprep' : 'text-slate-500'}`}>
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      {isComeback ? (
        <div className="mb-3 flex items-center justify-between px-4">
          <button
            type="button"
            onClick={() => setFreeOnly((current) => !current)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              freeOnly ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700'
            }`}
          >
            Free tests
          </button>
          <ProposedTag />
        </div>
      ) : null}

      {activeTab === 'live' ? (
        <div className="space-y-3 px-4 pb-6">
          {visibleLive.map((test) => (
            <article key={test.id} className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="flex gap-3">
                <DateBadge date={test.date} month={test.month} />
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bold">{test.title}</h2>
                    {test.live ? (
                      <span className="text-xs font-semibold text-rose-500">● LIVE</span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-700">
                        {test.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted">{test.meta}</p>
                  {isComeback ? (
                    <div className="mt-1">{test.isFree ? <FreeBadge /> : <PaidBadge />}</div>
                  ) : null}
                </div>
                <SaveButton item={{ id: `test-${test.id}`, type: 'test', title: test.title, to: `/tests/${test.id}` }} />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <p className="text-xs text-muted">{test.interested}</p>
                <button
                  type="button"
                  onClick={() => navigate(`/tests/${test.id}`)}
                  className="rounded-full border border-nprep px-3 py-1.5 text-xs font-semibold text-nprep"
                >
                  {test.isFree ? 'Register & Attend · FREE' : 'Register & Attend'}
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : null}

      {activeTab === 'mini' ? (
        <div className="px-4 pb-6">
          {showMiniCurrent ? (
            <CurrentTestCard
              test={miniTestCurrent}
              isComeback={isComeback}
              onAttempt={() => navigate(`/tests/${miniTestCurrent.id}`)}
            />
          ) : null}
          <p className="mb-2 mt-4 text-sm text-muted">Past Tests</p>
          <div className="space-y-2">
            {visibleMiniPast.map((test) => (
              <PastTestRow
                key={test.id}
                test={test}
                isComeback={isComeback}
                onOpen={() => navigate(`/tests/${test.id}`)}
              />
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === 'daily' ? (
        <div className="px-4 pb-6">
          {showDailyCurrent ? (
            <CurrentTestCard
              test={dailyTestCurrent}
              isComeback={isComeback}
              onAttempt={() => navigate(`/tests/${dailyTestCurrent.id}`)}
            />
          ) : null}
          <p className="mb-2 mt-4 text-sm text-muted">Other Tests</p>
          <div className="space-y-2">
            {visibleDailyOther.map((test) => (
              <div
                key={test.id}
                className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/tests/series/${test.id}`)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="text-sm font-semibold">{test.title}</span>
                  {isComeback ? test.isFree ? <FreeBadge /> : <PaidBadge /> : null}
                </button>
                <SaveButton
                  item={{
                    id: `test-${test.id}`,
                    type: 'test',
                    title: test.title,
                    to: `/tests/series/${test.id}`,
                  }}
                />
                <Icon name="chevron" className="h-4 w-4 text-slate-400" />
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === 'subject' ? (
        <div className="px-4 pb-6">
          <div className="rounded-3xl bg-white p-4 shadow-sm">
            <p className="text-sm text-muted">Recommended for you</p>
            <p className="mt-1 text-xs text-slate-500">Start with the chapter first to build clear concepts.</p>
            <div className="mt-3 rounded-2xl bg-blue-50 p-3">
              <div className="flex items-center gap-2">
                <p className="font-semibold">Applied Anatomy</p>
                {isComeback ? <FreeBadge /> : null}
              </div>
              <p className="text-xs text-nprep">10 Tests · 500 Questions</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/tests/subject-anatomy')}
              className="mt-3 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
            >
              Begin Your First Test
            </button>
            <p className="mt-2 text-center text-xs text-muted">10 tests available</p>
          </div>
          <p className="mb-2 mt-4 text-sm text-muted">Subjects</p>
          <div className="mb-3 flex gap-2 overflow-x-auto nprep-scroll">
            {subjectYearFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setYear(filter.id)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                  year === filter.id ? 'bg-nprep text-white' : 'bg-white text-slate-600'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="space-y-2">
            {visibleSubjects.map((subject) => (
              <div
                key={subject.id}
                className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/tests/subject-${subject.id}`)}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="text-sm font-semibold">{subject.name}</span>
                  {isComeback ? subject.isFree ? <FreeBadge /> : <PaidBadge /> : null}
                </button>
                <SaveButton
                  item={{
                    id: `test-subject-${subject.id}`,
                    type: 'test',
                    title: `${subject.name} test`,
                    to: `/tests/subject-${subject.id}`,
                  }}
                />
                <span className="ml-2 text-xs text-muted">{subject.progress} ›</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {activeTab === 'pyq' ? (
        <div className="px-4 pb-6">
          <p className="mb-2 text-sm text-muted">All Tests</p>
          <div className="space-y-2">
            {visiblePyq.map((test) => (
              <div
                key={test.id}
                className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => navigate(`/tests/${test.id}`)}
                  className="min-w-0 flex-1 text-left"
                >
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold">{test.name}</p>
                    {isComeback ? test.isFree ? <FreeBadge /> : <PaidBadge /> : null}
                  </div>
                  {test.meta ? <p className="text-xs text-muted">{test.meta}</p> : null}
                </button>
                <SaveButton
                  item={{
                    id: `test-${test.id}`,
                    type: 'test',
                    title: test.name,
                    to: `/tests/${test.id}`,
                  }}
                />
                <span className="ml-2 text-xs text-muted">{test.progress} ›</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </Screen>
  )
}

function DateBadge({ date, month }) {
  return (
    <div className="flex h-14 w-12 flex-col items-center justify-center rounded-xl bg-blue-50 text-nprep">
      <span className="text-lg font-bold leading-none">{date}</span>
      <span className="text-[11px]">{month}</span>
    </div>
  )
}

function CurrentTestCard({ test, onAttempt, isComeback }) {
  return (
    <article className="rounded-3xl bg-white p-4 shadow-sm">
      <div className="flex gap-3">
        <DateBadge date={test.date} month={test.month} />
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h2 className="font-bold">{test.title}</h2>
            {test.live ? <span className="text-xs font-semibold text-rose-500">● LIVE</span> : null}
          </div>
          <p className="text-xs text-muted">{test.meta}</p>
          {isComeback ? <div className="mt-1">{test.isFree ? <FreeBadge /> : <PaidBadge />}</div> : null}
        </div>
        <SaveButton item={{ id: `test-${test.id}`, type: 'test', title: test.title, to: `/tests/${test.id}` }} />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xs text-muted">Trusted by Toppers</p>
        <button
          type="button"
          onClick={onAttempt}
          className="rounded-full border border-nprep px-3 py-1.5 text-xs font-semibold text-nprep"
        >
          {test.isFree ? 'Attempt · FREE' : 'Attempt'}
        </button>
      </div>
    </article>
  )
}

function PastTestRow({ test, onOpen, isComeback }) {
  return (
    <div className="flex w-full items-center gap-3 rounded-2xl bg-white px-3 py-3 text-left shadow-sm">
      <button type="button" onClick={onOpen} className="flex min-w-0 flex-1 items-center gap-3 text-left">
        <DateBadge date={test.date} month={test.month} />
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-semibold">{test.title}</p>
            {isComeback ? test.isFree ? <FreeBadge /> : <PaidBadge /> : null}
          </div>
          <p className="text-xs text-muted">{test.meta}</p>
        </div>
      </button>
      <SaveButton item={{ id: `test-${test.id}`, type: 'test', title: test.title, to: `/tests/${test.id}` }} />
      {test.done ? <span className="text-emerald-500">✓</span> : <Icon name="chevron" className="h-4 w-4 text-slate-400" />}
    </div>
  )
}
