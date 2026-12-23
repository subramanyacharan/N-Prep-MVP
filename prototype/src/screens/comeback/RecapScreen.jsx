import { useNavigate } from 'react-router-dom'
import { ComebackShell, MetricCard } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'
import { needsShiftChangeFrequency, scheduleSummary } from '../../data/restartLoop'

export default function RecapScreen() {
  const navigate = useNavigate()
  const { metrics, journey, confirmNextWeekSchedule } = usePrototype()
  const askScheduleConfirmation = needsShiftChangeFrequency(journey.workSchedule)

  return (
    <ComebackShell title="Weekly recap" eyebrow="Day 7 · Proposed recap" day={7}>
      <p className="mb-4 text-sm text-muted">
        This recap uses only study activity recorded in this prototype. Notification opens are not counted as
        study.
      </p>
      <div className="grid grid-cols-1 gap-3">
        <MetricCard label="Active study days" value={metrics.studyDays} />
        <MetricCard label="Questions attempted" value={metrics.questionsAttempted} />
        <MetricCard label="Activities completed" value={metrics.activitiesCompleted} />
      </div>
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <p className="text-sm text-muted">Current work schedule</p>
        <p className="mt-1 font-semibold">{scheduleSummary(journey)}</p>
        <p className="mt-2 text-sm text-muted">Preferred study time: {journey.studyTime || 'Not selected yet'}</p>
      </div>
      {askScheduleConfirmation ? (
        <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
          <h2 className="text-lg font-bold">Is your work schedule still the same for next week?</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Rotational and changing shifts can make next week different. Confirm or update before continuing.
          </p>
          <div className="mt-4 space-y-2">
            <button
              type="button"
              onClick={() => confirmNextWeekSchedule('same')}
              className={`w-full rounded-2xl px-3 py-3 text-left text-sm font-medium ${
                journey.nextWeekScheduleAnswer === 'same' ? 'bg-nprep text-white' : 'bg-slate-50 text-slate-700'
              }`}
            >
              Yes, keep my current schedule.
            </button>
            <button
              type="button"
              onClick={() => {
                confirmNextWeekSchedule('update')
                navigate('/comeback/schedule', { state: { from: '/comeback/recap' } })
              }}
              className={`w-full rounded-2xl px-3 py-3 text-left text-sm font-medium ${
                journey.nextWeekScheduleAnswer === 'update' || journey.nextWeekScheduleAnswer === 'updated'
                  ? 'bg-nprep text-white'
                  : 'bg-slate-50 text-slate-700'
              }`}
            >
              No, update my schedule.
            </button>
            <button
              type="button"
              onClick={() => confirmNextWeekSchedule('frequent')}
              className={`w-full rounded-2xl px-3 py-3 text-left text-sm font-medium ${
                journey.nextWeekScheduleAnswer === 'frequent'
                  ? 'bg-nprep text-white'
                  : 'bg-slate-50 text-slate-700'
              }`}
            >
              My shifts change frequently.
            </button>
          </div>
          {journey.nextWeekScheduleAnswer === 'same' ? (
            <p className="mt-3 text-sm text-slate-600">Next week will keep the current schedule and reminder time.</p>
          ) : null}
          {journey.nextWeekScheduleAnswer === 'frequent' ? (
            <p className="mt-3 text-sm text-slate-600">
              Shift changes are marked as unpredictable. You can update availability whenever the next shift is
              known.
            </p>
          ) : null}
          {journey.nextWeekScheduleAnswer === 'updated' ? (
            <p className="mt-3 text-sm text-slate-600">Your updated schedule is now used across the prototype.</p>
          ) : null}
        </div>
      ) : null}
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <h2 className="text-lg font-bold">Continue next week</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          You can keep using the same free NPrep resources for short study sessions. Super Mode remains the
          existing daily plan if you want a fuller schedule later.
        </p>
        <button
          type="button"
          onClick={() => navigate('/home')}
          className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
        >
          Continue preparation
        </button>
      </div>
    </ComebackShell>
  )
}
