import Container from './Container'
import Feature from './Feature'
import InfoSection from './InfoSection'

export default function FeaturesSection({ features = [], info }) {
  return (
    <section className="bg-paper pt-[90px] pb-[127px]">
      <Container>
        <div className="grid gap-[30px] md:grid-cols-3">
          {features.map((f) => (
            <Feature key={f.version} {...f} />
          ))}
        </div>
        <div className="mt-[87px]">
          <InfoSection {...info} />
        </div>
      </Container>
    </section>
  )
}
