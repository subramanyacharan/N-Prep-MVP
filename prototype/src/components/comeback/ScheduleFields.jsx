import {
  hidesWorkShiftQuestions,
  needsShiftChangeFrequency,
  needsUsualShiftTiming,
  shiftChangeFrequencies,
  shiftTimings,
  workSchedules,
} from '../../data/restartLoop'

export function ChoiceGroup({ title, options, value, onChange }) {
  return (
    <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold">{title}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
              value === item.id ? 'bg-nprep text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export function ScheduleFields({
  workSchedule,
  shiftTiming,
  customShiftTiming,
  shiftChangeFrequency,
  onWorkScheduleChange,
  onShiftTimingChange,
  onCustomShiftTimingChange,
  onShiftChangeFrequencyChange,
}) {
  return (
    <>
      <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
        <label className="block">
          <span className="text-sm font-semibold">What is your current work schedule?</span>
          <select
            value={workSchedule}
            onChange={(event) => onWorkScheduleChange(event.target.value)}
            className="mt-3 w-full rounded-2xl border border-line bg-slate-50 px-3 py-3 text-sm outline-none focus:border-nprep"
          >
            <option value="">Select work schedule</option>
            {workSchedules.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Work schedule is stored separately from preferred study time. The prototype does not assume you are
          free before or after a shift.
        </p>
      </div>

      {needsUsualShiftTiming(workSchedule) ? (
        <>
          <ChoiceGroup
            title="Usual shift timing"
            options={shiftTimings}
            value={shiftTiming}
            onChange={onShiftTimingChange}
          />
          {shiftTiming === 'custom' ? (
            <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
              <label className="block">
                <span className="text-sm font-semibold">Custom shift timing</span>
                <input
                  value={customShiftTiming}
                  onChange={(event) => onCustomShiftTimingChange(event.target.value)}
                  placeholder="Example: 10 AM – 6 PM"
                  className="mt-3 w-full rounded-2xl border border-line px-3 py-3 text-sm outline-none focus:border-nprep"
                />
              </label>
            </div>
          ) : null}
        </>
      ) : null}

      {needsShiftChangeFrequency(workSchedule) ? (
        <ChoiceGroup
          title="How frequently do your shifts change?"
          options={shiftChangeFrequencies}
          value={shiftChangeFrequency}
          onChange={onShiftChangeFrequencyChange}
        />
      ) : null}

      {hidesWorkShiftQuestions(workSchedule) ? (
        <p className="mt-4 rounded-2xl bg-blue-50 px-3 py-2 text-sm text-nprep">
          Work shift questions are hidden for this schedule. Reminders will use your preferred study time.
        </p>
      ) : null}
    </>
  )
}

export function scheduleFieldsComplete({
  workSchedule,
  shiftTiming,
  customShiftTiming,
  shiftChangeFrequency,
}) {
  if (!workSchedule) return false
  if (needsUsualShiftTiming(workSchedule) && !shiftTiming) return false
  if (needsUsualShiftTiming(workSchedule) && shiftTiming === 'custom' && !customShiftTiming.trim()) {
    return false
  }
  if (needsShiftChangeFrequency(workSchedule) && !shiftChangeFrequency) return false
  return true
}
