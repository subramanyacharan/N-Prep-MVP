import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { FreeBadge, PaidBadge } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'
import { collegeSubjects, examSubjects, sampleLectures } from '../../data/videos'

export default function VideoSubjectScreen() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const { videoMode, isComeback, recordActivity } = usePrototype()
  const subjects = videoMode === 'exam' ? examSubjects : collegeSubjects
  const subject = useMemo(
    () => subjects.find((item) => item.id === subjectId) || examSubjects[0],
    [subjectId, subjects],
  )
  const [activeLecture, setActiveLecture] = useState(null)
  const [recorded, setRecorded] = useState(false)

  function watchLecture(lecture) {
    setActiveLecture(lecture)
    setRecorded(false)
  }

  function completeSampleWatch() {
    if (isComeback && activeLecture && (subject.isFree || activeLecture.isFree)) {
      recordActivity({
        id: `activity-video-${subject.id}-${activeLecture.id}`,
        type: 'video',
        title: 'Free video',
        topic: subject.name,
        questionsAttempted: 0,
      })
      setRecorded(true)
    }
    setActiveLecture(null)
  }

  const overlay = activeLecture ? (
    <div className="absolute inset-0 z-40 bg-black/50">
      <div className="absolute inset-x-0 bottom-0 rounded-t-[28px] bg-white p-5 pb-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Sample lecture</p>
        <h2 className="mt-2 text-lg font-bold">{activeLecture.title}</h2>
        <p className="mt-1 text-sm text-muted">
          {subject.name} · {activeLecture.duration}
        </p>
        <div className="mt-4 flex h-36 items-center justify-center rounded-2xl bg-slate-900 text-white">
          <Icon name="play" className="h-10 w-10" />
        </div>
        <p className="mt-3 text-sm text-muted">
          Playback is simulated in this prototype. Completing the sample lecture records the study activity.
        </p>
        <button
          type="button"
          onClick={completeSampleWatch}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Complete sample lecture
        </button>
        <button
          type="button"
          onClick={() => setActiveLecture(null)}
          className="mt-3 w-full rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-600"
        >
          Close
        </button>
      </div>
    </div>
  ) : null

  return (
    <Screen nav={false} overlay={overlay} className="page-pattern">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate('/videos')}>
          <Icon name="back" />
        </button>
        <div>
          <h1 className="text-lg font-bold">{subject.name}</h1>
          <p className="text-xs text-muted">{subject.faculty}</p>
        </div>
        {isComeback ? subject.isFree ? <FreeBadge /> : <PaidBadge /> : null}
      </header>
      {recorded ? (
        <p className="mx-4 mb-3 rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          Sample lecture recorded as a completed study activity.
        </p>
      ) : null}
      <section className="space-y-3 px-4">
        {sampleLectures.map((lecture) => (
          <div key={lecture.id} className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold">{lecture.title}</p>
                {isComeback && subject.isFree && lecture.isFree ? <FreeBadge /> : null}
              </div>
              <p className="text-xs text-muted">{lecture.duration}</p>
            </div>
            <div className="flex items-center gap-2">
              <SaveButton
                item={{
                  id: `video-${subject.id}-${lecture.id}`,
                  type: 'video',
                  title: `${subject.name}: ${lecture.title}`,
                  to: `/videos/${subject.id}`,
                }}
              />
              <button
                type="button"
                onClick={() => watchLecture(lecture)}
                className="rounded-full bg-nprep px-3 py-1.5 text-xs font-semibold text-white"
              >
                Watch
              </button>
            </div>
          </div>
        ))}
      </section>
    </Screen>
  )
}
