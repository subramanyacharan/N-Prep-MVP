import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Avatar } from '../../components/ui/Avatar'
import { FreeBadge, PaidBadge, ProposedTag } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'
import {
  collegeSubjects,
  collegeYearFilters,
  continueLecture,
  examSubjects,
  examYearFilters,
} from '../../data/videos'

export default function VideosScreen() {
  const navigate = useNavigate()
  const { videoMode, setVideoMode, isComeback } = usePrototype()
  const [year, setYear] = useState('all')
  const [freeOnly, setFreeOnly] = useState(false)
  const [banner, setBanner] = useState(true)
  const [sheet, setSheet] = useState(false)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState('')

  const filters = videoMode === 'exam' ? examYearFilters : collegeYearFilters
  const subjects = videoMode === 'exam' ? examSubjects : collegeSubjects
  const lectureTotal = videoMode === 'exam' ? 113 : 203
  const visibleSubjects = useMemo(() => {
    const byYear = year === 'all' ? subjects : subjects.filter((item) => item.year === year)
    return isComeback && freeOnly ? byYear.filter((item) => item.isFree) : byYear
  }, [subjects, year, isComeback, freeOnly])

  function switchMode(nextMode) {
    setSheet(false)
    setLoading(true)
    window.setTimeout(() => {
      setVideoMode(nextMode)
      setYear('all')
      setFreeOnly(false)
      setLoading(false)
      setToast(`Content changed to ${nextMode === 'exam' ? 'Exam Mode' : 'College Mode'}`)
      window.setTimeout(() => setToast(''), 1800)
    }, 900)
  }

  const overlay = (
    <>
      {sheet ? (
        <div className="absolute inset-0 z-40 bg-black/40">
          <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white p-4 pb-8">
            <div className="mb-3 flex justify-end">
              <button type="button" onClick={() => setSheet(false)}>
                <Icon name="close" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <ModeCard
                title="Exam Mode"
                hours="700 Hours"
                copy="Fast Learning for exam"
                points={['High-yield topics', 'PYQ’s & Patterns', 'Faster Revision', 'Best for Competitive Exams']}
                current={videoMode === 'exam'}
                onSwitch={() => switchMode('exam')}
              />
              <ModeCard
                title="College mode"
                hours="1400 Hours"
                copy="Covered across 4 years"
                points={['Full syllabus', 'Answer writing', 'Deep Concepts', 'Best for Semester/College Exams']}
                current={videoMode === 'college'}
                onSwitch={() => switchMode('college')}
              />
            </div>
            <p className="mt-4 text-center text-xs font-medium text-amber-600">
              ★ Recommended for you : Exam Mode
            </p>
          </div>
        </div>
      ) : null}

      {loading ? (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/35">
          <div className="w-[260px] rounded-3xl bg-white p-6 text-center shadow-xl">
            <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-blue-100 border-t-nprep" />
            <p className="font-bold">Opening {videoMode === 'exam' ? 'College Mode' : 'Exam Mode'}</p>
            <p className="mt-1 text-xs text-muted">
              {videoMode === 'exam'
                ? 'Learn with college-focused study materials.'
                : 'Stay focused with a real exam-like experience.'}
            </p>
          </div>
        </div>
      ) : null}

      {toast ? (
        <div className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs text-white">
          ✓ {toast}
        </div>
      ) : null}
    </>
  )

  return (
    <Screen className="page-pattern" overlay={overlay}>
      <header className="flex items-center justify-between px-4 py-2">
        <button type="button" onClick={() => setSheet(true)} className="flex items-center gap-1">
          <h1 className="text-[22px] font-bold">Videos</h1>
          <span className="text-sm text-slate-500">
            {videoMode === 'exam' ? 'Exam mode' : 'College mode'} ▾
          </span>
        </button>
        <div className="flex items-center gap-3 text-slate-600">
          <Icon name="search" />
          <Icon name="download" />
        </div>
      </header>

      {banner ? (
        <div className="mx-4 mb-3 flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm">
          <Avatar name="Exam Mode" size={36} />
          <div className="flex-1">
            <p className="text-sm font-semibold">
              {videoMode === 'exam' ? 'Know more about Exam mode' : 'Switch to Exam mode'}
            </p>
            <p className="text-[11px] text-muted">
              {videoMode === 'exam' ? 'A real exam-like experience.' : 'Exam Relevant Concepts & Strategies'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSheet(true)}
            className="rounded-full bg-nprep px-3 py-1.5 text-xs font-semibold text-white"
          >
            {videoMode === 'exam' ? 'Watch' : 'Switch'}
          </button>
          <button type="button" onClick={() => setBanner(false)} className="text-slate-400">
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      <section className="px-4">
        <p className="mb-2 text-sm text-muted">Continue Watching</p>
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex gap-3">
            <Avatar name={continueLecture.faculty} size={52} tone={2} />
            <div>
              <p className="font-semibold leading-snug">{continueLecture.title}</p>
              <p className="text-xs text-muted">{continueLecture.faculty}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <p className="text-sm">{continueLecture.lecture}</p>
            <div className="flex items-center gap-2">
              {isComeback ? <FreeBadge /> : null}
              <SaveButton
                item={{
                  id: continueLecture.id,
                  type: 'video',
                  title: continueLecture.title,
                  to: '/videos/foundation',
                }}
              />
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div className="h-1.5 flex-1 rounded-full bg-slate-100" />
            <span className="text-xs text-muted">0/{lectureTotal}</span>
          </div>
          <button
            type="button"
            onClick={() => navigate('/videos/foundation')}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            <Icon name="play" className="h-4 w-4" />
            Resume Lecture 80
          </button>
        </div>
      </section>

      <button
        type="button"
        className="mx-4 mt-3 flex w-[calc(100%-2rem)] items-center justify-between rounded-2xl bg-white px-4 py-3 text-left shadow-sm"
      >
        <div>
          <p className="text-sm font-bold text-nprep">RAPID REVISION 2.0</p>
          <p className="text-xs text-muted">Nursing under 100 hours</p>
        </div>
        <Icon name="chevron" className="h-4 w-4 text-slate-400" />
      </button>

      <section className="mt-4 px-4 pb-8">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm text-muted">Subjects</p>
          {isComeback ? <ProposedTag /> : null}
        </div>
        <div className="mb-3 flex gap-2 overflow-x-auto nprep-scroll">
          {filters.map((filter) => (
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
          {isComeback ? (
            <button
              type="button"
              onClick={() => setFreeOnly((current) => !current)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                freeOnly ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700'
              }`}
            >
              Free videos
            </button>
          ) : null}
        </div>
        <div className="space-y-3">
          {visibleSubjects.map((subject) => (
            <div
              key={subject.id}
              className="flex w-full items-center gap-3 rounded-2xl bg-white p-3 text-left shadow-sm"
            >
              <button
                type="button"
                onClick={() => navigate(`/videos/${subject.id}`)}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-nprep">
                  <Icon name="book" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-semibold">{subject.name}</p>
                    {isComeback ? subject.isFree ? <FreeBadge /> : <PaidBadge /> : null}
                  </div>
                  <p className="text-xs text-muted">{subject.faculty}</p>
                  {isComeback && subject.freeCount ? (
                    <p className="text-[11px] font-semibold text-emerald-700">{subject.freeCount}</p>
                  ) : null}
                </div>
              </button>
              <SaveButton
                item={{
                  id: `video-${subject.id}`,
                  type: 'video',
                  title: subject.name,
                  to: `/videos/${subject.id}`,
                }}
              />
              <Icon name="chevron" className="h-4 w-4 text-slate-400" />
            </div>
          ))}
        </div>
      </section>
    </Screen>
  )
}

function ModeCard({ title, hours, copy, points, current, onSwitch }) {
  return (
    <div className={`rounded-3xl border p-3 ${current ? 'border-blue-100 bg-blue-50/60' : 'border-line'}`}>
      {current ? (
        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-nprep">Current</span>
      ) : (
        <span className="inline-block h-4" />
      )}
      <p className="mt-2 text-sm font-bold">{title}</p>
      <p className="text-lg font-extrabold">{hours}</p>
      <p className="text-[11px] text-muted">{copy}</p>
      <ul className="mt-3 space-y-1 text-[11px] text-slate-600">
        {points.map((point) => (
          <li key={point}>• {point}</li>
        ))}
      </ul>
      {current ? null : (
        <button
          type="button"
          onClick={onSwitch}
          className="mt-3 w-full rounded-full bg-nprep py-2 text-xs font-semibold text-white"
        >
          Switch
        </button>
      )}
    </div>
  )
}
