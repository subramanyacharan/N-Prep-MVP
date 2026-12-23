import { usePrototype } from '../../context/PrototypeContext'
import { Icon } from './Icons'

export function SaveButton({ item, className = '' }) {
  const { isComeback, isSaved, toggleSave } = usePrototype()
  if (!isComeback) return null

  const saved = isSaved(item.id)

  return (
    <button
      type="button"
      aria-label={saved ? 'Remove from saved' : 'Save for later'}
      onClick={(event) => {
        event.stopPropagation()
        toggleSave(item)
      }}
      className={`flex h-8 w-8 items-center justify-center rounded-full ${
        saved ? 'bg-nprep text-white' : 'bg-slate-50 text-slate-500'
      } ${className}`}
    >
      <Icon name="bookmark" className="h-4 w-4" />
    </button>
  )
}
