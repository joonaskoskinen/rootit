import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Differentiation } from "@/components/differentiation"
import { Services } from "@/components/services"
import { BeforeAfter } from "@/components/before-after"
import { FaqSection } from "@/components/faq-section"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home(): React.JSX.Element {
  return (
    <div className="relative min-h-screen bg-background">
      <Header />
      <main id="sisalto">
        <Hero />
        <Differentiation />
        <Services />
        <BeforeAfter />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
