import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { RequestReviewButton } from "@/components/request-review-button"

export function WebsiteShowcase() {
  return (
    <div id="verkkosivut" className="scroll-mt-24 border-t border-border pt-12 sm:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Verkkosivut pienyrityksille</p>
          <h3 className="mt-5 max-w-lg text-balance text-3xl font-medium leading-tight tracking-tight text-foreground sm:text-4xl">Hyvä ensivaikutelma alkaa verkkosivuista.</h3>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">Toteutan pienyrityksille selkeät verkkosivut, jotka kertovat olennaisen ja tuntuvat omalta. Sovimme sisällöstä, laajuudesta ja hinnasta yhdessä ennen työn aloittamista.</p>
          <div className="mt-7"><RequestReviewButton label="Kysy verkkosivuista" problem="Olen kiinnostunut yritykseni verkkosivuista." category="Verkkosivut" /></div>
        </div>
        <figure className="min-w-0">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/20">
            <div className="flex items-center justify-between border-b border-border px-4 py-3 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">Sivustokonsepti</span>
              <span>Havainnekuva</span>
            </div>
            <div className="bg-[#e9e9e4] p-4 text-[#222c29] sm:p-6">
              <div className="flex items-center justify-between pb-5">
                <span className="text-sm font-semibold tracking-[0.12em]">TILA STUDIO</span>
                <span className="text-xs">Suunnittelua elämää varten</span>
              </div>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image src="/images/website-concept.png" alt="Havainnekuva pohjoismaisesta sisustussuunnittelustudion verkkosivusta" fill className="object-cover" sizes="(max-width: 1024px) 90vw, 520px" />
              </div>
              <div className="flex items-end justify-between gap-4 pt-5">
                <p className="max-w-xs text-xl font-medium leading-tight tracking-tight sm:text-2xl">Tiloja, joissa on hyvä olla.</p>
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
          <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">Esimerkkikonsepti havainnollistaa mahdollista toteutusta – ei asiakastyö.</figcaption>
        </figure>
      </div>
    </div>
  )
}
