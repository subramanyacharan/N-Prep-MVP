export function Icon({ name, className = 'h-5 w-5' }) {
  const paths = {
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    search: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16.5 20 20.5" />
      </>
    ),
    phone: <path d="M7 3.8h3.2l1.2 3-1.8 1.2a12 12 0 0 0 5.4 5.4l1.2-1.8 3 1.2V17a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 5 6a2 2 0 0 1 2-2.2Z" />,
    home: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-8.5Z" />,
    qbank: (
      <>
        <path d="M6 5.5h9.5A2.5 2.5 0 0 1 18 8v11.5H8A2 2 0 0 1 6 17.5V5.5Z" />
        <path d="M6 17.5A2 2 0 0 1 8 15.5h10" />
      </>
    ),
    videos: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M10.2 9.2v5.6L15 12l-4.8-2.8Z" />
      </>
    ),
    tests: (
      <>
        <rect x="6" y="4.5" width="12" height="15" rx="2" />
        <path d="M9 9h6M9 12.5h6M9 16h4" />
      </>
    ),
    buy: (
      <>
        <path d="M5 7h15l-1.4 8.2a2 2 0 0 1-2 1.6H9.2a2 2 0 0 1-2-1.6L5.5 5H3.5" />
        <circle cx="10" cy="19.2" r="1.1" />
        <circle cx="16.5" cy="19.2" r="1.1" />
      </>
    ),
    back: <path d="M15 5 8 12l7 7" />,
    chevron: <path d="M9 6l6 6-6 6" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    download: <path d="M12 4v11M7.5 11.5 12 16l4.5-4.5M5 19h14" />,
    bookmark: <path d="M7 4.5h10v16l-5-3.2-5 3.2v-16Z" />,
    filter: <path d="M5 7h14M8 12h8M10.5 17h3" />,
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.8v2.1M12 18.1v2.1M4.9 6.5l1.6 1.5M17.5 16l1.6 1.5M3.8 12h2.1M18.1 12h2.1M4.9 17.5l1.6-1.5M17.5 8l1.6-1.5" />
      </>
    ),
    play: <path d="M9 7.5v9l8-4.5-8-4.5Z" />,
    bolt: <path d="M13 3 6.5 13h5L11 21l6.5-10h-5L13 3Z" />,
    target: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      </>
    ),
    bulb: <path d="M9 18h6M10 21h4M8.2 14.2A5.5 5.5 0 1 1 15.8 14c-.8.8-1.3 1.7-1.5 2.8H9.7c-.2-1.1-.7-2-1.5-2.6Z" />,
    film: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="M8 6v12M16 6v12M4 10h4M4 14h4M16 10h4M16 14h4" />
      </>
    ),
    book: <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4H19v15.5H7.5A2.5 2.5 0 0 0 5 22V6.5Z" />,
    chat: <path d="M5 6.5h14v9.2H9.2L5 19.2V6.5Z" />,
    check: <path d="M5 12.5 9.5 17 19 7.5" />,
    flame: <path d="M12 3s2.2 3 2.2 5.2c0 1.3-.7 2.2-1.5 2.8 1.8-.2 3.8-1.6 3.8-4.2C18.8 10.8 20 13 20 15.2A8 8 0 1 1 4 15c0-3.4 2.4-5.6 4.2-7.4C9.2 6.6 10.4 5 12 3Z" />,
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
