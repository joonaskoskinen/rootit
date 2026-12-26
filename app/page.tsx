import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServicesOverview } from "@/components/services-overview"
import { PricingSection } from "@/components/pricing-section"
import { AiOrSelfSection } from "@/components/ai-or-self-section"
import { BeforeAfter } from "@/components/before-after"
import { MaintenanceSection } from "@/components/maintenance-section"
import { FaqSection } from "@/components/faq-section"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home(): React.JSX.Element {
  return (
    <div className="sivusi-page min-h-screen">
      <div>
        <Header />
        <main>
          <Hero />
          <ServicesOverview />
          <PricingSection />
          <AiOrSelfSection />
          <BeforeAfter />
          <MaintenanceSection />
          <FaqSection />
          <FinalCta />
        </main>
        <Footer />
      </div>
    </div>
  )
}
