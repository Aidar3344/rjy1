import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import FeaturesSection from './components/FeaturesSection'
import Products from './components/Products'
import Brands from './components/Brands'
import Promo from './components/Promo'
import Footer from './components/Footer'
import {
  navItems,
  heroContent,
  features,
  info,
  products,
  brands,
  promo,
  socials,
  copyright,
} from './data/content'

function App() {
  return (
    <>
      <Header navItems={navItems} />
      <main>
        <Hero {...heroContent} />
        <FeaturesSection features={features} info={info} />
        <Products items={products} />
        <Brands items={brands} />
        <Promo {...promo} />
      </main>
      <Footer socials={socials} copyright={copyright} />
    </>
  )
}

export default App
