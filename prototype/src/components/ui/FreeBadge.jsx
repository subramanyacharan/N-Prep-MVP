export function FreeBadge({ className = '' }) {
  return (
    <span className={`inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-700 ${className}`}>
      FREE
    </span>
  )
}

export function PaidBadge({ className = '' }) {
  return (
    <span className={`inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-slate-500 ${className}`}>
      PAID
    </span>
  )
}

export function ProposedTag() {
  return (
    <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-nprep">
      Proposed
    </span>
  )
}
