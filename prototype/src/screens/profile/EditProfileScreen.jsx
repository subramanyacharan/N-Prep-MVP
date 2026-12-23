import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/ui/Icons'
import { usePrototype } from '../../context/PrototypeContext'

const degrees = ['B. Sc. Nursing', 'GNM Nursing', 'Post Basic B.Sc Nursing', 'M.Sc Nursing']
const semesters = ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8', 'Passout']

export default function EditProfileScreen() {
  const navigate = useNavigate()
  const { user, setUser } = usePrototype()
  const [form, setForm] = useState(user)

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  return (
    <Screen nav={false} className="bg-white">
      <header className="flex items-center gap-3 px-4 py-2">
        <button type="button" onClick={() => navigate('/profile')}>
          <Icon name="back" />
        </button>
        <h1 className="text-lg font-bold">Edit Profile</h1>
      </header>

      <div className="flex justify-center py-4">
        <Avatar name={form.name} size={84} />
      </div>

      <div className="space-y-4 px-4 pb-8">
        <Field label="Name" value={form.name} onChange={(value) => update('name', value)} />
        <Field label="Date of Birth" value={form.dob} onChange={(value) => update('dob', value)} />
        <div>
          <p className="mb-2 text-sm font-semibold">Gender</p>
          <div className="grid grid-cols-2 gap-2">
            {['Male', 'Female'].map((gender) => (
              <button
                key={gender}
                type="button"
                onClick={() => update('gender', gender)}
                className={`rounded-2xl border px-3 py-3 text-sm ${
                  form.gender === gender ? 'border-nprep bg-blue-50' : 'border-line'
                }`}
              >
                {gender}
              </button>
            ))}
          </div>
        </div>
        <Field label="College name" value={form.college} onChange={(value) => update('college', value)} />
        <div>
          <p className="mb-2 text-sm font-semibold">Degree</p>
          <div className="flex flex-wrap gap-2">
            {degrees.map((degree) => (
              <button
                key={degree}
                type="button"
                onClick={() => update('degree', degree)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  form.degree === degree ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {degree}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold">Semester</p>
          <div className="flex flex-wrap gap-2">
            {semesters.map((semester) => (
              <button
                key={semester}
                type="button"
                onClick={() => update('status', semester)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  form.status === semester ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {semester}
              </button>
            ))}
          </div>
        </div>
        <Field label="City" value={form.city} onChange={(value) => update('city', value)} />
        <button
          type="button"
          onClick={() => {
            setUser(form)
            navigate('/profile')
          }}
          className="w-full rounded-full bg-navy py-3.5 text-sm font-semibold text-white"
        >
          Update Profile
        </button>
      </div>
    </Screen>
  )
}

function Field({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-line px-3 py-3 text-sm outline-none focus:border-nprep"
      />
    </label>
  )
}
