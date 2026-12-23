import { useNavigate } from 'react-router-dom'

export function SuperModeFab() {
  const navigate = useNavigate()

  return (
    <button
      type="button"
      onClick={() => navigate('/super-mode')}
      className="absolute bottom-[78px] left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-nprep px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-300/50"
    >
      <span className="text-base">➤</span>
      Super Mode
    </button>
  )
}
