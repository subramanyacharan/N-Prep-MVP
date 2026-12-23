import { useNavigate } from 'react-router-dom'
import { Screen } from '../../components/layout/Screen'
import { Icon } from '../../components/ui/Icons'

const features = [
  'Video lectures (Tab & Mobile)',
  'Rapid revision Lectures',
  'Topic wise Question Bank',
  'Subject Tests',
  'PYQ Papers',
  'Daily Test',
  'One to One Mentorship',
]

export default function BuyScreen() {
  const navigate = useNavigate()

  return (
    <Screen className="bg-[#f4f7fb]">
      <div className="px-4 pt-2">
        <button type="button" onClick={() => navigate('/home')} className="text-slate-500">
          <Icon name="close" />
        </button>
        <p className="mt-4 text-center text-sm italic text-slate-500">Koyi bhi exam</p>
        <h1 className="mt-1 text-center text-[28px] font-extrabold leading-tight text-navy">
          Ab Crack hoga Double Speed se!
        </h1>
        <p className="mt-2 text-center text-xs text-muted">25,000+ Students Upgraded Last Year</p>
      </div>

      <section className="mx-4 mt-5 overflow-hidden rounded-[28px] bg-white shadow-sm">
        <div className="bg-nprep px-4 py-2 text-xs font-semibold text-white">⚡ Best recommended plan</div>
        <div className="p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-lg font-bold">GOLD Batch</p>
              <p className="text-xs text-muted">Designed for 5 Month</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-emerald-600">Save ₹2933</p>
              <p className="text-2xl font-extrabold">₹8499</p>
              <p className="text-xs text-muted line-through">₹11332</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {features.map((feature) => (
              <div key={feature} className="rounded-2xl border border-line p-2 text-center text-[11px] leading-snug">
                {feature}
              </div>
            ))}
          </div>
          <p className="mt-3 text-[11px] text-muted">NPrep Notes are exclusively available only with the Gold Plan!</p>
        </div>
      </section>

      <div className="px-4 pb-4 pt-6">
        <button type="button" className="w-full rounded-full bg-navy py-3.5 text-sm font-semibold text-white">
          Check Validity ›
        </button>
      </div>
    </Screen>
  )
}
