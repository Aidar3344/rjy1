import { ArrowRightIcon } from './Icons'

export default function ProductCard({ image, title, circulation, description, href = '#' }) {
  return (
    <article className="flex flex-col">
      <img src={image} alt={title} className="aspect-[255/179] w-full object-cover" />
      <h3 className="mt-[19px] text-[28px] leading-8 font-normal">{title}</h3>
      <p className="mt-[5px] text-xs text-muted">{circulation}</p>
      <p className="mt-[7px] flex-1 text-[17px] leading-[31px] text-muted">{description}</p>
      <a href={href} className="group mt-[11px] inline-flex items-center gap-1.5 self-start text-lg text-accent">
        Подробнее
        <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
      </a>
    </article>
  )
}
