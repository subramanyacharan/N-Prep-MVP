import { NavLink } from 'react-router-dom'
import { Icon } from '../ui/Icons'

const tabs = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/qbank', label: 'QBank', icon: 'qbank' },
  { to: '/videos', label: 'Videos', icon: 'videos' },
  { to: '/tests', label: 'Tests', icon: 'tests' },
  { to: '/buy', label: 'Buy', icon: 'buy' },
]

export function BottomNav() {
  return (
    <nav className="absolute inset-x-0 bottom-0 z-20 border-t border-line bg-white/95 px-2 pb-2 pt-1 backdrop-blur">
      <div className="grid grid-cols-5">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 py-1 text-[11px] ${
                isActive ? 'font-semibold text-nprep' : 'text-slate-400'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon name={tab.icon} className="h-5 w-5" />
                <span>{tab.label}</span>
                <span className={`h-0.5 w-6 rounded-full ${isActive ? 'bg-nprep' : 'bg-transparent'}`} />
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
