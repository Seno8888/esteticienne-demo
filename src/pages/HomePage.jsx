import Hero from '../components/Hero'
import Deroulement from '../components/Deroulement'
import Gallery from '../components/Gallery'
import Faq from '../components/Faq'
import Testimonials from '../components/Testimonials'
import CtaBanner from '../components/CtaBanner'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Deroulement />
      <Gallery />
      <Faq />
      <Testimonials />
      <CtaBanner />
    </main>
  )
}
