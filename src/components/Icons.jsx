const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }

export function SearchIcon(props) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...props}>
      <circle cx="13" cy="10" r="6.5" />
      <path d="M8.4 14.6 3.5 19.5" />
    </svg>
  )
}

export function LoginIcon(props) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" {...base} {...props}>
      <path d="M14 3.5h5.5v17H14" />
      <path d="M3.5 12H14M10 8l4 4-4 4" />
    </svg>
  )
}

export function FacebookIcon(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M3 3h18v18h-6v-7h2.4l.4-2.8H15V9.4c0-.8.3-1.4 1.4-1.4H18V5.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v1.9H9.5V14H12v7H3z" />
    </svg>
  )
}

export function TwitterIcon(props) {
  return (
    <svg width="22" height="20" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23 5.1c-.8.4-1.7.6-2.6.7.9-.6 1.6-1.4 2-2.5-.9.5-1.9.9-2.9 1.1A4.5 4.5 0 0 0 11.8 8.5 12.8 12.8 0 0 1 2.5 3.8a4.5 4.5 0 0 0 1.4 6 4.4 4.4 0 0 1-2-.6v.1c0 2.2 1.5 4 3.6 4.4-.7.2-1.4.2-2 .1.6 1.8 2.2 3.1 4.2 3.1A9 9 0 0 1 1 18.8 12.8 12.8 0 0 0 7.9 21c8.3 0 12.8-6.9 12.8-12.8v-.6c.9-.7 1.7-1.5 2.3-2.5z" />
    </svg>
  )
}

export function InstagramIcon(props) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="currentColor" />
      <circle cx="12" cy="12" r="4.3" fill="none" stroke="#4c5866" strokeWidth="2.2" />
      <circle cx="17.6" cy="6.4" r="1.3" fill="#4c5866" />
    </svg>
  )
}

export function YoutubeIcon(props) {
  return (
    <svg width="22" height="20" viewBox="0 0 24 24" {...props}>
      <rect x="1" y="4" width="22" height="16" rx="4.5" fill="currentColor" />
      <path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="#4c5866" />
    </svg>
  )
}

export function ArrowRightIcon(props) {
  return (
    <svg width="18" height="12" viewBox="0 0 18 12" {...base} strokeWidth={1.4} {...props}>
      <path d="M1 6h16M12 1l5 5-5 5" />
    </svg>
  )
}
