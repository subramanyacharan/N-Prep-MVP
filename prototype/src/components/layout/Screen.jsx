import { BottomNav } from './BottomNav'

export function Screen({ children, nav = true, fab = null, overlay = null, className = '' }) {
  return (
    <div className="relative h-full">
      <div className={`nprep-scroll h-full overflow-y-auto ${nav ? 'pb-28' : 'pb-6'} ${className}`}>
        {children}
      </div>
      {fab}
      {nav ? <BottomNav /> : null}
      {overlay}
    </div>
  )
}
