import Container from './Container'
import BrandCard from './BrandCard'

export default function Brands({ items = [] }) {
  return (
    <section className="bg-paper pt-[92px] pb-[88px]">
      <Container className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((brand) => (
          <BrandCard key={brand.name} {...brand} />
        ))}
      </Container>
    </section>
  )
}
 