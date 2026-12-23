import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { ChoiceGroup, ScheduleFields, scheduleFieldsComplete } from '../../components/comeback/ScheduleFields'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'
import { scheduleSummary, studyTimes } from '../../data/restartLoop'

export default function ScheduleUpdateScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { journey, updateWorkSchedule } = usePrototype()
  const returnTo = location.state?.from || '/profile'
  const [workSchedule, setWorkSchedule] = useState(journey.workSchedule || '')
  const [shiftTiming, setShiftTiming] = useState(journey.shiftTiming || '')
  const [customShiftTiming, setCustomShiftTiming] = useState(journey.customShiftTiming || '')
  const [shiftChangeFrequency, setShiftChangeFrequency] = useState(journey.shiftChangeFrequency || '')
  const [studyTime, setStudyTime] = useState(journey.studyTime || studyTimes[0])

  const canSave = scheduleFieldsComplete({
    workSchedule,
    shiftTiming,
    customShiftTiming,
    shiftChangeFrequency,
  })

  function saveSchedule() {
    if (!canSave) return
    updateWorkSchedule({
      workSchedule,
      shiftTiming,
      customShiftTiming,
      shiftChangeFrequency,
      studyTime,
    })
    navigate(returnTo)
  }

  const form = (
    <>
      <div className="rounded-3xl bg-white p-4 shadow-sm">
        <p className="text-sm text-muted">Current schedule</p>
        <p className="mt-1 font-semibold">{scheduleSummary(journey)}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Update your work schedule, shift details, and preferred study reminder time. Reminders follow the
          latest preferred study time, not an assumed gap around a shift.
        </p>
      </div>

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
        title="Preferred study reminder time"
        options={studyTimes.map((item) => ({ id: item, label: item }))}
        value={studyTime}
        onChange={setStudyTime}
      />

      <button
        type="button"
        onClick={saveSchedule}
        disabled={!canSave}
        className={`mt-5 w-full rounded-full py-3 text-sm font-semibold text-white ${
          canSave ? 'bg-nprep' : 'bg-slate-300'
        }`}
      >
        Save schedule
      </button>
    </>
  )

  if (returnTo === '/profile') {
    return (
      <Screen nav={false} className="page-pattern">
        <header className="flex items-center gap-3 px-4 py-2">
          <button type="button" onClick={() => navigate('/profile')}>
            <Icon name="back" />
          </button>
          <h1 className="text-lg font-bold">Update Work Schedule</h1>
        </header>
        <div className="px-4 pb-8">{form}</div>
      </Screen>
    )
  }

  return (
    <ComebackShell title="Update work schedule" eyebrow="Proposed schedule update">
      {form}
    </ComebackShell>
  )
}
