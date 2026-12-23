import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { FreeBadge } from '../../components/ui/FreeBadge'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'
import { qbankSubjects, sampleMcq } from '../../data/qbank'

export default function QBankSubjectScreen() {
  const { subjectId } = useParams()
  const navigate = useNavigate()
  const subject = useMemo(
    () => qbankSubjects.find((item) => item.id === subjectId) || qbankSubjects[0],
    [subjectId],
  )
  const [selected, setSelected] = useState(null)
  const { isComeback, recordActivity } = usePrototype()

  function submitAnswer() {
    if (isComeback && selected !== null) {
      recordActivity({
        id: `activity-qbank-${subject.id}`,
        type: 'qbank',
        title: 'QBank practice',
        topic: subject.name,
        questionsAttempted: 1,
      })
    }
    navigate('/qbank')
  }

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate('/qbank')}>
          <Icon name="back" />
        </button>
        <h1 className="flex-1 text-lg font-bold">{subject.name}</h1>
        {isComeback && subject.isFree ? <FreeBadge /> : null}
        <SaveButton
          item={{
            id: `qbank-${subject.id}`,
            type: 'qbank',
            title: subject.name,
            to: `/qbank/${subject.id}`,
          }}
        />
      </header>
      <section className="px-4">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <p className="text-xs text-muted">{subject.meta}</p>
          <h2 className="mt-3 text-[17px] font-bold leading-snug">{sampleMcq.question}</h2>
          <div className="mt-4 space-y-2">
            {sampleMcq.options.map((option, index) => (
              <button
                key={option}
                type="button"
                onClick={() => setSelected(index)}
                className={`w-full rounded-2xl border px-3 py-3 text-left text-sm ${
                  selected === index ? 'border-nprep bg-blue-50' : 'border-line bg-slate-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={submitAnswer}
            className="mt-4 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            Submit sample answer
          </button>
        </div>
      </section>
    </Screen>
  )
}
