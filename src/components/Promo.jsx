import Container from './Container'
import Button from './Button'

export default function Promo({ title, text, buttonText, buttonHref, image }) {
  return (
    <section className="bg-white">
      <Container className="flex flex-col gap-10 pt-[85px] lg:flex-row lg:items-end lg:justify-between">
        <div className="self-start lg:max-w-[320px] lg:pt-[53px]">
          <h2 className="text-[38px] leading-10 font-normal">{title}</h2>
          <p className="mt-[9px] text-[17px] leading-[31px] text-muted">{text}</p>
          <Button href={buttonHref} className="mt-[35px]">
            {buttonText}
          </Button>
        </div>
        <img src={image} alt={title} className="block w-full max-w-[725px] self-center lg:-mr-[2px] lg:self-end" />
      </Container>
    </section>
  )
}
