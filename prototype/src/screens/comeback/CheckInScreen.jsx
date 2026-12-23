import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ComebackShell } from '../../components/comeback/ComebackShell'
import { usePrototype } from '../../context/PrototypeContext'
import { barriers, preparationGoals, studyDurations, studyTimes } from '../../data/restartLoop'

export default function CheckInScreen() {
  const navigate = useNavigate()
  const { journey, completeCheckIn } = usePrototype()
  const [barrier, setBarrier] = useState(journey.barrier || barriers[0].id)
  const [studyDuration, setStudyDuration] = useState(journey.studyDuration || '10')
  const [studyTime, setStudyTime] = useState(journey.studyTime || studyTimes[3])
  const [goal, setGoal] = useState(journey.goal || preparationGoals[0])

  function saveCheckIn() {
    completeCheckIn({ barrier, studyDuration, studyTime, goal })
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
      <ChoiceGroup
        title="Preferred study time"
        options={studyTimes.map((item) => ({ id: item, label: item }))}
        value={studyTime}
        onChange={setStudyTime}
      />
      <ChoiceGroup
        title="Preparation goal"
        options={preparationGoals.map((item) => ({ id: item, label: item }))}
        value={goal}
        onChange={setGoal}
      />

      <button
        type="button"
        onClick={saveCheckIn}
        className="mt-5 w-full rounded-full bg-nprep py-3 text-sm font-semibold text-white"
      >
        Save and see a short activity
      </button>
    </ComebackShell>
  )
}

function ChoiceGroup({ title, options, value, onChange }) {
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
