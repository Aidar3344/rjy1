export default function Button({ href = '#', children, className = '' }) {
  return (
    <a
      href={href}
      className={`inline-flex h-[70px] w-[255px] items-center justify-center border border-accent text-lg text-accent transition-colors hover:bg-accent hover:text-white ${className}`}
    >
      {children}
    </a>
  )
}
