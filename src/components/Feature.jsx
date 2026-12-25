export default function Feature({ version, text, image }) {
  return (
    <div className="flex items-center gap-[34px] border-t border-rule pt-[15px]">
      <img src={image} alt="" className="h-[125px] w-[156px] shrink-0" />
      <div className="text-base leading-[27px]">
        <p className="text-ink">{version}</p>
        <p className="text-muted">{text}</p>
      </div>
    </div>
  )
}
