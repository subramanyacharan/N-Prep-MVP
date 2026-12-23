import { useNavigate, useParams } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'
import { SaveButton } from '../../components/ui/SaveButton'
import { usePrototype } from '../../context/PrototypeContext'

export default function TestAttemptScreen() {
  const { testId } = useParams()
  const navigate = useNavigate()
  const { isComeback, recordActivity } = usePrototype()

  function completeSampleAttempt() {
    if (isComeback) {
      recordActivity({
        id: `activity-test-${testId}`,
        type: 'test',
        title: 'Free test',
        topic: testId.replaceAll('-', ' '),
        questionsAttempted: 1,
      })
    }
    navigate('/tests')
  }

  return (
    <Screen nav={false} className="page-pattern">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate(-1)}>
          <Icon name="back" />
        </button>
        <h1 className="flex-1 text-lg font-bold">Test preview</h1>
        <SaveButton
          item={{
            id: `test-${testId}`,
            type: 'test',
            title: testId.replaceAll('-', ' '),
            to: `/tests/${testId}`,
          }}
        />
      </header>
      <section className="px-4">
        <div className="rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-xs uppercase tracking-wide text-muted">Sample test</p>
          <h2 className="mt-2 text-xl font-bold">{testId.replaceAll('-', ' ')}</h2>
          <p className="mt-2 text-sm text-muted">
            This prototype shows the test entry screen. Timed test-taking is outside the current scope.
          </p>
          <button
            type="button"
            onClick={completeSampleAttempt}
            className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
          >
            Complete sample attempt
          </button>
          <button
            type="button"
            onClick={() => navigate('/tests')}
            className="mt-3 w-full rounded-full bg-slate-100 py-3 text-sm font-semibold text-slate-600"
          >
            Back to Tests
          </button>
        </div>
      </section>
    </Screen>
  )
}
