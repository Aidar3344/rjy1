export default function InfoSection({ title, paragraphs = [], image }) {
  return (
    <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
      <img src={image} alt="" className="block w-full max-w-[736px] [mask-image:linear-gradient(to_right,black_88%,transparent),linear-gradient(to_bottom,black_90%,transparent)] [mask-composite:intersect]" />
      <div className="lg:w-[350px] lg:pb-10">
        <h2 className="whitespace-pre-line text-[38px] leading-10 font-normal">{title}</h2>
        {paragraphs.map((p, i) => (
          <p key={i} className="mt-[18px] text-[17px] leading-[31px] text-muted first-of-type:mt-[17px]">
            {p}
          </p>
        ))}
      </div>
    </div>
  )
}
