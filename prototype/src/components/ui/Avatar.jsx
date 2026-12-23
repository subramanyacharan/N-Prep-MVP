const palettes = [
  ['#f6d7c3', '#c9846a'],
  ['#d9e8ff', '#4d78c9'],
  ['#fde7c7', '#d0893a'],
  ['#e4d8ff', '#6d56c9'],
  ['#d8f3e6', '#2f9d6a'],
]

export function Avatar({ name = 'N', size = 40, tone = 0 }) {
  const [bg, fg] = palettes[tone % palettes.length]
  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold"
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.34 }}
    >
      {initials}
    </div>
  )
}
