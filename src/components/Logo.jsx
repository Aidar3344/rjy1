export default function Logo({ href = '/', light = false, className = '' }) {
  const color = light ? 'text-white border-white' : 'text-ink border-ink'
  return (
    <a href={href} aria-label="Simple" className={`inline-flex items-center gap-1 ${color} ${className}`}>
      <span className="size-[15px] rounded-full border border-inherit" />
      <span className="text-[19px] font-light leading-none">simple</span>
      <span className="ml-[3px] h-[15px] w-[31px] rounded-full border border-inherit" />
      <span className="size-[15px] rounded-full border border-inherit" />
    </a>
  )
}
