export default function BrandCard({ name, logo, href = '#' }) {
  return (
    <a
      href={href}
      title={name}
      className="flex h-[134px] items-center justify-center border border-[#c8c8c8] bg-paper transition-shadow hover:shadow-md"
    >
      <img src={logo} alt={name} className="h-[131px] w-[251px] max-w-full object-contain" />
    </a>
  )
}
