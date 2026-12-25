import Container from './Container'
import Button from './Button'

export default function Hero({ title, text, buttonText, buttonHref, image }) {
  return (
    <section className="bg-white">
      <Container className="flex flex-col gap-10 pt-16 md:flex-row md:items-end md:justify-between md:pt-[59px]">
        <div className="self-start pb-16 md:max-w-[440px] md:pt-[71px] md:pb-0">
          <h1 className="whitespace-pre-line text-[44px] leading-[1.05] font-normal md:text-[56px]">{title}</h1>
          <p className="mt-[39px] max-w-[400px] text-base leading-[27px] text-muted">{text}</p>
          <Button href={buttonHref} className="mt-[34px]">
            {buttonText}
          </Button>
        </div>
        <img src={image} alt="" className="block w-full max-w-[541px] self-center md:self-end" />
      </Container>
    </section>
  )
}
