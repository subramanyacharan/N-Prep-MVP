import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'
import { dailyOtherTests, dailySeriesTests } from '../../data/tests'

const filters = ['All', 'Attempted', 'Unattempted', 'Paused']

export default function TestSeriesScreen() {
  const { seriesId } = useParams()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  const series = dailyOtherTests.find((item) => item.id === seriesId) || dailyOtherTests[0]

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate('/tests?type=daily')}>
          <Icon name="back" />
        </button>
        <h1 className="text-lg font-bold">{series.title}</h1>
      </header>
      <div className="mb-3 flex gap-2 overflow-x-auto px-4 nprep-scroll">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              filter === item ? 'bg-nprep text-white' : 'bg-white text-slate-600'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="px-4">
        <article className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs text-nprep">22 Dec</p>
              <h2 className="font-bold">{series.title}</h2>
              <p className="text-xs text-muted">100 MCQs · 60 Mins · 100 Marks</p>
            </div>
            <span className="text-xs font-semibold text-rose-500">● LIVE</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/tests/mpsc-22')}
            className="mt-3 rounded-full border border-nprep px-3 py-1.5 text-xs font-semibold text-nprep"
          >
            {series.isFree ? 'Attempt · FREE' : 'Attempt'}
          </button>
        </article>
        <p className="mb-2 mt-4 text-sm text-muted">Past Tests</p>
        <div className="space-y-2">
          {dailySeriesTests.slice(1).map((test) => (
            <button
              key={test.id}
              type="button"
              onClick={() => navigate(`/tests/${test.id}`)}
              className="flex w-full items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-sm"
            >
              <div>
                <p className="text-sm font-semibold">
                  {test.date} {test.month} · {test.title}
                </p>
                <p className="text-xs text-muted">{test.meta}</p>
              </div>
              <Icon name="chevron" className="h-4 w-4 text-slate-400" />
            </button>
          ))}
        </div>
      </div>
    </Screen>
  )
}
