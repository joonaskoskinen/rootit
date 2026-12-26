import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { BeforeAfter } from "@/components/before-after"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home(): React.JSX.Element {
  return (
    <div className="sivusi-page min-h-screen">
      <div>
      <Header />
      <main>
        <Hero />
        <BeforeAfter />
        <FinalCta />
      </main>
      <Footer />
      </div>
    </div>
  )
}
