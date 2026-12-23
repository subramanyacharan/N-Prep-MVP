import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { SuperModeFab } from '../../components/layout/SuperModeFab'
import { Avatar } from '../../components/ui/Avatar'
import { FreeBadge, ProposedTag } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'
import { freeCatalogue } from '../../data/freeResources'
import { dayRoutes } from '../../data/restartLoop'
import {
  continueWatching,
  notesItem,
  quizzes,
  resourceCards,
  shortcuts,
  toppers,
} from '../../data/home'

export default function HomeScreen() {
  const navigate = useNavigate()
  const { isComeback, user, saved, journey, getRecommendedActivity, markOpenedWithoutActivity } = usePrototype()
  const [quizIndex, setQuizIndex] = useState(0)
  const [topperIndex, setTopperIndex] = useState(0)
  const quiz = quizzes[quizIndex]
  const topper = toppers[topperIndex]
  const showCheckInPrompt = isComeback && !journey.checkInComplete && !journey.alreadyActive
  const activity = isComeback ? getRecommendedActivity() : null

  const overlay = showCheckInPrompt ? (
    <div className="absolute inset-0 z-40 bg-black/40">
      <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white p-5 pb-8">
        <div className="mb-3 flex items-center justify-between">
          <ProposedTag />
          <p className="text-xs text-muted">Day 1 check-in</p>
        </div>
        <h2 className="text-xl font-bold">Welcome back</h2>
        <p className="mt-1 text-sm text-muted">
          A short check-in helps choose a small restart activity. This is a proposed step, not an existing
          NPrep screen.
        </p>
        <button
          type="button"
          onClick={() => navigate('/comeback/check-in')}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Start check-in
        </button>
      </div>
    </div>
  ) : null

  return (
    <Screen fab={<SuperModeFab />} overlay={overlay} className="page-pattern">
      <header className="flex items-center justify-between px-4 pb-2 pt-1">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => navigate('/profile')} className="text-ink">
            <Icon name="menu" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/buy')}
            className="rounded-md bg-nprep px-2 py-0.5 text-[11px] font-bold text-white"
          >
            PASS
          </button>
        </div>
        <div className="flex items-center gap-1 text-[15px] font-semibold">
          Quizzes <span className="text-nprep">⚡</span>
        </div>
        <div className="flex items-center gap-3 text-slate-600">
          {isComeback ? (
            <button type="button" onClick={() => navigate('/saved')} className="text-nprep">
              <Icon name="bookmark" className="h-5 w-5" />
            </button>
          ) : null}
          <Icon name="phone" className="h-5 w-5" />
          <Icon name="search" className="h-5 w-5" />
        </div>
      </header>

      <section className="px-4">
        <div className="rounded-[28px] bg-white p-4 shadow-sm">
          <p className="text-center text-xs text-muted">3 Questions in 3 Minutes</p>
          <h2 className="mt-3 text-[17px] font-bold leading-snug">{quiz.question}</h2>
          <div className="mt-3 rounded-xl bg-slate-50 px-3 py-3 text-sm text-slate-400">
            <span className="mr-2 font-semibold text-slate-500">A</span>
            {quiz.option}
          </div>
          <button
            type="button"
            onClick={() => navigate('/quiz')}
            className="mt-4 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            Answer Now
          </button>
          <p className="mt-2 text-center text-xs text-muted">{quiz.attempted}</p>
        </div>
        <div className="mt-2 flex justify-center gap-1.5">
          {quizzes.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setQuizIndex(index)}
              className={`h-1.5 rounded-full ${index === quizIndex ? 'w-4 bg-nprep' : 'w-1.5 bg-slate-300'}`}
            />
          ))}
        </div>
      </section>

      {isComeback ? (
        <section className="mt-4 px-4">
          <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Study Restart</p>
                <p className="text-[11px] text-muted">Proposed comeback loop</p>
              </div>
              <ProposedTag />
            </div>
            {journey.alreadyActive ? (
              <p className="text-sm text-slate-600">
                You are already studying. Comeback reminders are paused.
              </p>
            ) : (
              <>
                <p className="text-sm text-slate-600">
                  {journey.missedDay
                    ? "Missed a day? That's okay. You can start again today."
                    : journey.pendingIncomplete
                      ? 'A smaller activity is ready if you have a few minutes.'
                      : activity?.reason}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        journey.missedDay
                          ? '/comeback/restart'
                          : journey.checkInComplete
                            ? dayRoutes[journey.demoDay] || '/comeback/activity'
                            : '/comeback/check-in',
                      )
                    }
                    className="flex-1 rounded-full bg-nprep py-2.5 text-xs font-semibold text-white"
                  >
                    Continue restart
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      markOpenedWithoutActivity()
                      navigate('/lock')
                    }}
                    className="rounded-full bg-slate-100 px-3 py-2.5 text-xs font-semibold text-slate-600"
                  >
                    Alerts
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      ) : null}

      {isComeback ? (
        <section className="mt-4 px-4">
          <div className="rounded-3xl border border-blue-100 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold">Free on NPrep</p>
                <p className="text-[11px] text-muted">{freeCatalogue.note}</p>
              </div>
              <ProposedTag />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <FreeResourceTile
                title="Videos"
                count={`${freeCatalogue.videos} videos`}
                onClick={() => navigate('/videos')}
              />
              <FreeResourceTile
                title="QBank"
                count={`${freeCatalogue.qbankTopics} topics`}
                onClick={() => navigate('/qbank')}
              />
              <FreeResourceTile
                title="Tests"
                count={`${freeCatalogue.tests} tests`}
                onClick={() => navigate('/tests')}
              />
            </div>
            <p className="mt-3 text-[11px] text-muted">
              Free plan usage: {user.usage.videoTime.total} min videos · {user.usage.testsAttempted.total} tests ·{' '}
              {user.usage.qbankSolved.total} QBank questions
            </p>
            {saved.length ? (
              <button
                type="button"
                onClick={() => navigate('/saved')}
                className="mt-3 text-xs font-semibold text-nprep"
              >
                My Saved Resources ({saved.length})
              </button>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="mt-4 flex gap-3 overflow-x-auto px-4 nprep-scroll">
        {shortcuts.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => item.to && navigate(item.to)}
            className="flex w-[68px] shrink-0 flex-col items-center gap-1"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-nprep shadow-sm">
              <Icon name={item.icon} className="h-6 w-6" />
            </span>
            <span className="text-center text-[11px] text-slate-600">{item.label}</span>
          </button>
        ))}
      </section>

      <section className="mt-5 px-4">
        <div className="mb-3 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <p className="text-xs font-semibold text-slate-500">NPrep’s NORCET 11 Toppers</p>
          <div className="h-px flex-1 bg-slate-200" />
        </div>
        <button
          type="button"
          onClick={() => setTopperIndex((topperIndex + 1) % toppers.length)}
          className="flex w-full items-center justify-between rounded-3xl bg-white px-4 py-4 text-left shadow-sm"
        >
          <div>
            <p className="text-3xl font-extrabold tracking-tight">
              AIR <span className="text-nprep">{topper.rank.replace('AIR ', '')}</span>
            </p>
            <span className="mt-2 inline-block rounded-full bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-700">
              {topper.plan}
            </span>
          </div>
          <div className="text-center">
            <Avatar name={topper.name} size={72} tone={topperIndex} />
            <p className="mt-1 text-xs font-medium">{topper.name}</p>
          </div>
        </button>
        <p className="mt-2 text-center text-sm font-medium text-nprep">▶ Watch Preparation Journey</p>
      </section>

      <section className="mt-4 space-y-3 px-4">
        <button
          type="button"
          onClick={() => navigate('/videos/foundation')}
          className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-800 text-white">
            <Icon name="play" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">{continueWatching.title}</p>
            <p className="text-xs text-muted">{continueWatching.duration}</p>
            <p className="text-xs font-semibold text-nprep">Watch Now</p>
          </div>
          <Icon name="chevron" className="h-4 w-4 text-slate-400" />
        </button>
        <button
          type="button"
          onClick={() => navigate('/videos/foundation')}
          className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-nprep">
            <Icon name="book" />
          </div>
          <p className="flex-1 text-sm font-semibold">{notesItem.title}</p>
          <Icon name="chevron" className="h-4 w-4 text-slate-400" />
        </button>
      </section>

      <section className="mt-4 px-4">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#1b8cff] to-[#4aa3ff] p-4 text-white">
          <p className="text-lg font-bold">Latest Nursing Job Alerts!</p>
          <p className="mt-1 max-w-[210px] text-xs text-blue-50">
            Don’t miss government and private jobs updates
          </p>
          <button type="button" className="mt-3 rounded-full bg-white px-4 py-2 text-sm font-semibold text-nprep">
            Check Openings
          </button>
        </div>
      </section>

      <section className="mt-4 px-4">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <span className="rounded-full bg-orange-50 px-2 py-1 text-[10px] font-semibold text-orange-600">
            1:1 Mentorship
          </span>
          <p className="mt-2 text-xs text-muted">Get guidance from Rankers</p>
          <p className="text-2xl font-extrabold leading-tight">Talk to my mentor</p>
          <div className="mt-3 flex -space-x-2">
            <Avatar name="Ranker One" size={36} tone={1} />
            <Avatar name="Ranker Two" size={36} tone={2} />
            <Avatar name="Ranker Three" size={36} tone={3} />
          </div>
        </div>
      </section>

      <section className="mt-4 flex gap-3 overflow-x-auto px-4 pb-8 nprep-scroll">
        {resourceCards.map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={() => navigate(card.to)}
            className="h-[180px] w-[148px] shrink-0 rounded-3xl bg-white p-4 text-left shadow-sm"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-lg font-bold">{card.title}</p>
              {isComeback && card.isFree ? <FreeBadge /> : null}
            </div>
            <p className="mt-1 text-xs leading-snug text-muted">{card.copy}</p>
            {isComeback && card.freeLabel ? (
              <p className="mt-2 text-[11px] font-semibold text-emerald-700">{card.freeLabel}</p>
            ) : null}
            <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-nprep">
              <Icon name={card.id === 'qbank' ? 'qbank' : card.id === 'tests' ? 'tests' : 'book'} />
            </div>
          </button>
        ))}
      </section>
    </Screen>
  )
}

function FreeResourceTile({ title, count, onClick }) {
  return (
    <button type="button" onClick={onClick} className="rounded-2xl bg-blue-50 px-2 py-3 text-left">
      <FreeBadge />
      <p className="mt-2 text-sm font-bold">{title}</p>
      <p className="text-[11px] text-slate-500">{count}</p>
    </button>
  )
}
