import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { WhySivusi } from "@/components/why-sivusi"
import { ProcessSection } from "@/components/process-section"
import { FaqSection } from "@/components/faq-section"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home(): React.JSX.Element {
  return (
    <div className="sivusi-page flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <WhySivusi />
        <ProcessSection />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  )
}
