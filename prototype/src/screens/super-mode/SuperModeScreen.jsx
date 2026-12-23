import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'

const days = [1, 2, 3, 4, 5, 6]

export default function SuperModeScreen() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('today')

  return (
    <Screen nav={false} className="bg-[#f4f7fb]">
      <header className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => navigate('/home')}>
            <Icon name="back" />
          </button>
          <div>
            <h1 className="text-lg font-bold">Super Mode</h1>
            <p className="text-xs text-muted">Passout · Exam September 11</p>
          </div>
        </div>
        <span className="text-slate-500">▮▮</span>
      </header>

      <section className="mx-4 overflow-hidden rounded-3xl bg-gradient-to-r from-[#123a8c] to-[#3d7dff] p-4 text-white">
        <span className="rounded-full bg-white/15 px-2 py-1 text-[10px]">Introducing</span>
        <p className="mt-2 text-2xl font-extrabold">Super Mode</p>
        <p className="text-sm text-blue-100">Your Shortest Path to Selection</p>
      </section>

      <section className="mx-4 mt-3 rounded-3xl bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <p className="font-semibold">Today’s Progress</p>
          <span className="text-xs text-muted">Day 1 of 263</span>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border-4 border-nprep text-sm font-bold">
            1/2
          </div>
          <div>
            <p className="font-semibold">Tasks completed</p>
            <p className="text-xs text-muted">1 left</p>
          </div>
        </div>
      </section>

      <div className="mx-4 mt-3 grid grid-cols-2 rounded-full bg-white p-1 shadow-sm">
        {['today', 'weekly'].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`rounded-full py-2 text-sm font-semibold capitalize ${
              tab === item ? 'bg-blue-50 text-nprep' : 'text-slate-500'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'today' ? (
        <>
          <div className="mt-3 flex gap-2 overflow-x-auto px-4 nprep-scroll">
            {days.map((day) => (
              <div
                key={day}
                className={`flex h-16 w-14 shrink-0 flex-col items-center justify-center rounded-2xl ${
                  day === 1 ? 'bg-white ring-2 ring-nprep' : 'bg-white text-slate-400'
                }`}
              >
                <span className="text-[10px]">{day === 1 ? 'Today' : `Day`}</span>
                <span className="font-bold">{day}</span>
              </div>
            ))}
          </div>
          <div className="mx-4 mt-3 rounded-2xl bg-white p-3 text-sm shadow-sm">
            NPrep Pass active · 90% left
            <p className="text-xs text-muted">Videos, QBank and tests in your plan are open</p>
          </div>
          <section className="mx-4 mt-4">
            <p className="mb-2 font-semibold">Today’s Learning Plan</p>
            <div className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">Getting Started</p>
                  <p className="text-xs text-muted">Orientation</p>
                </div>
                <span className="text-xs text-emerald-600">1/1</span>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-3">
                <div>
                  <p className="text-sm font-semibold">Daily Quiz</p>
                  <p className="text-xs text-muted">3 questions</p>
                </div>
                <span className="text-emerald-500">✓</span>
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold">Medical & Surgical Nursing</p>
                <button
                  type="button"
                  onClick={() => navigate('/videos/msn')}
                  className="mt-2 flex w-full items-center justify-between rounded-2xl bg-slate-50 px-3 py-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold">Blood - 01</p>
                    <p className="text-xs text-muted">50:21 mins</p>
                  </div>
                  <Icon name="chevron" className="h-4 w-4 text-slate-400" />
                </button>
              </div>
            </div>
          </section>
        </>
      ) : (
        <section className="mx-4 mt-4 rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-center text-sm font-semibold">Week 1 of 38</p>
          <p className="mt-3 text-sm">Weekly Progress</p>
          <p className="text-xs text-muted">1 of 21 tasks done</p>
          <div className="mt-2 h-1.5 rounded-full bg-slate-100">
            <div className="h-1.5 w-[8%] rounded-full bg-nprep" />
          </div>
          {[1, 2, 3, 4, 5, 6, 7].map((day) => (
            <div key={day} className="mt-3 flex items-center justify-between border-t border-line pt-3 text-sm">
              <span>Day {day}</span>
              <span className="text-muted">{day === 1 ? '1/2' : '0/4'}</span>
            </div>
          ))}
        </section>
      )}

      <div className="mx-4 mt-4 flex items-center justify-between rounded-2xl bg-white p-3 shadow-sm">
        <div>
          <p className="text-[10px] font-semibold text-nprep">UP NEXT</p>
          <p className="text-sm font-semibold">Blood - 01</p>
          <p className="text-xs text-muted">50:21 mins</p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/videos/msn')}
          className="rounded-full bg-nprep px-3 py-2 text-xs font-semibold text-white"
        >
          Watch Now
        </button>
      </div>
    </Screen>
  )
}
