import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'
import { quizzes } from '../../data/home'
import { activities } from '../../data/restartLoop'

export default function SampleQuestionScreen() {
  const navigate = useNavigate()
  const { isComeback, recordActivity } = usePrototype()
  const [selected, setSelected] = useState(null)
  const quiz = quizzes[0]

  function submitQuiz() {
    if (isComeback && selected !== null) {
      recordActivity(activities.quiz)
    }
    navigate('/home')
  }

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate('/home')}>
          <Icon name="back" />
        </button>
        <h1 className="text-lg font-bold">Quizzes</h1>
      </header>
      <section className="px-4">
        <div className="rounded-3xl bg-white p-4 shadow-sm">
          <h2 className="text-[17px] font-bold leading-snug">{quiz.question}</h2>
          <div className="mt-4 space-y-2">
            {[
              'Consume just after menstrual bleeding',
              'It is taken daily as a regular pill',
              'It replaces emergency care',
              'It is only for hospital use',
            ].map((option, index) => (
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
            onClick={submitQuiz}
            className="mt-4 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            Submit
          </button>
        </div>
      </section>
    </Screen>
  )
}
