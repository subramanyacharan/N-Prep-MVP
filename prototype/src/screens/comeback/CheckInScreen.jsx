import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { ChoiceGroup, ScheduleFields, scheduleFieldsComplete } from '../../components/comeback/ScheduleFields'
import { usePrototype } from '../../context/PrototypeContext'
import { barriers, preparationGoals, studyDurations, studyTimes } from '../../data/restartLoop'

export default function CheckInScreen() {
  const navigate = useNavigate()
  const { journey, completeCheckIn } = usePrototype()
  const [barrier, setBarrier] = useState(journey.barrier || barriers[0].id)
  const [studyDuration, setStudyDuration] = useState(journey.studyDuration || '10')
  const [studyTime, setStudyTime] = useState(journey.studyTime || studyTimes[3])
  const [goal, setGoal] = useState(journey.goal || preparationGoals[0])
  const [workSchedule, setWorkSchedule] = useState(journey.workSchedule || '')
  const [shiftTiming, setShiftTiming] = useState(journey.shiftTiming || '')
  const [customShiftTiming, setCustomShiftTiming] = useState(journey.customShiftTiming || '')
  const [shiftChangeFrequency, setShiftChangeFrequency] = useState(journey.shiftChangeFrequency || '')

  const canSave = scheduleFieldsComplete({
    workSchedule,
    shiftTiming,
    customShiftTiming,
    shiftChangeFrequency,
  })

  function saveCheckIn() {
    if (!canSave) return
    completeCheckIn({
      barrier,
      studyDuration,
      studyTime,
      goal,
      workSchedule,
      shiftTiming,
      customShiftTiming,
      shiftChangeFrequency,
    })
    navigate('/comeback/activity')
  }

  return (
    <ComebackShell title="Welcome back" eyebrow="Day 1 · Proposed check-in" day={1}>
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <h2 className="text-xl font-bold leading-snug">What made it difficult to continue your preparation?</h2>
        <p className="mt-2 text-sm text-muted">
          This check-in is a proposed restart step. It is not an existing NPrep screen.
        </p>
        <div className="mt-4 space-y-2">
          {barriers.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setBarrier(item.id)}
              className={`w-full rounded-2xl px-3 py-3 text-left text-sm font-medium ${
                barrier === item.id ? 'bg-nprep text-white' : 'bg-slate-50 text-slate-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <ChoiceGroup
        title="Comfortable study duration"
        options={studyDurations.map((item) => ({ id: item.id, label: item.label }))}
        value={studyDuration}
        onChange={setStudyDuration}
      />
      <ScheduleFields
        workSchedule={workSchedule}
        shiftTiming={shiftTiming}
        customShiftTiming={customShiftTiming}
        shiftChangeFrequency={shiftChangeFrequency}
        onWorkScheduleChange={(value) => {
          setWorkSchedule(value)
          setShiftTiming('')
          setCustomShiftTiming('')
          setShiftChangeFrequency('')
        }}
        onShiftTimingChange={setShiftTiming}
        onCustomShiftTimingChange={setCustomShiftTiming}
        onShiftChangeFrequencyChange={setShiftChangeFrequency}
      />
      <ChoiceGroup
        title="Preferred study time"
        options={studyTimes.map((item) => ({ id: item, label: item }))}
        value={studyTime}
        onChange={setStudyTime}
      />
      <p className="mt-2 px-1 text-xs leading-relaxed text-muted">
        Preferred study time is when you want a reminder. It is not inferred from your work shift.
      </p>
      <ChoiceGroup
        title="Preparation goal"
        options={preparationGoals.map((item) => ({ id: item, label: item }))}
        value={goal}
        onChange={setGoal}
      />

      <button
        type="button"
        onClick={saveCheckIn}
        disabled={!canSave}
        className={`mt-5 w-full rounded-full py-3 text-sm font-semibold text-white ${
          canSave ? 'bg-nprep' : 'bg-slate-300'
        }`}
      >
        Save and see a short activity
      </button>
    </ComebackShell>
  )
}
