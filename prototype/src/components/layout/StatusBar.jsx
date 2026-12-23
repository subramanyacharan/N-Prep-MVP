export function StatusBar({ time = '10:32', tone = 'dark' }) {
  const light = tone === 'light'

  return (
    <div
      className={`flex h-8 items-center justify-between px-5 text-[12px] font-semibold ${
        light ? 'text-white' : 'text-ink'
      }`}
    >
      <span>{time}</span>
      <div className={`flex items-center gap-1.5 text-[11px] ${light ? 'text-slate-200' : 'text-slate-600'}`}>
        <span>▮▮▮</span>
        <span>WiFi</span>
        <span>68%</span>
      </div>
    </div>
  )
}
