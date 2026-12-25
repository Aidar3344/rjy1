import Container from './Container'
import ProductCard from './ProductCard'

export default function Products({ items = [] }) {
  return (
    <section className="bg-white pt-[90px] pb-[88px]">
      <Container className="grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard key={item.title} {...item} />
        ))}
      </Container>
    </section>
  )
}
