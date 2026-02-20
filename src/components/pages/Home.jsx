import Hero from '../UI/Hero'
import Categories from '../UI/Categories'
import Testimonials from '../UI/Testimonials'
import SpecialDeals from '../UI/SpecialDeals'
import FAQ from '../UI/FAQ'
import Newsletter from '../UI/Newsletter'
import WhyChooseUs from '../UI/WhyChooseUs'
import AppDownload from '../UI/AppDownload'
import ProductSlider from '../products/ProductSlider'
import { products } from '../../productData/products'
import ProductSection from '../products/ProductSection'

function Home() {
  return (
    <>
      <Hero />
      <ProductSection title="Trending Product" products={products} />
      <ProductSection title="Featured Product" products={products} />
      <ProductSection title="Latest Product" products={products} />
      <ProductSection title="Deal fo the day" products={products} />
      <Categories />
      <Testimonials />
      <SpecialDeals />
      <FAQ />
      <Newsletter />
      <WhyChooseUs />
      <AppDownload />
    </>
  );
}

export default Home
