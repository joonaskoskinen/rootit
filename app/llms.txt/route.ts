import { SITE } from "@/lib/site"

const body = `# ${SITE.name}

> Suomalainen palvelu, joka suunnittelee ja uudistaa pk-yritysten nettisivut sekä kehittää näkyvyyttä hakukoneissa (SEO) ja tekoälyhauissa (GEO).

Sivusi.com auttaa suomalaisia pieniä ja keskisuuria yrityksiä löytymään verkosta. Ilmainen kartoitus on 0 € eikä sido mihinkään.

## Palvelut

- [Nettisivut](${SITE.url}/nettisivut): Uusien nettisivujen suunnittelu ja toteutus. Paketit alkaen 149 € (alv 0 %).
- [Sivujen uudistus](${SITE.url}/sivujen-uudistus): Vanhojen nettisivujen ilme, rakenne, nopeus ja mobiilikäyttö kuntoon. Alkaen 299 € (alv 0 %), enintään 5 sivua.
- [SEO](${SITE.url}/seo): Hakukoneoptimointi: seuranta, tekniset korjaukset, 1 sisältö kuukaudessa ja raportti. 99 €/kk (alv 0 %).
- [GEO](${SITE.url}/geo): Generative Engine Optimization eli näkyvyys tekoälyhauissa: tekoälynäkyvyyden seuranta, sisältöjen kehitys ja raportti. 99 €/kk (alv 0 %).
- [Ylläpito](${SITE.url}/yllapito): Hosting, varmuuskopiot, päivitykset ja 30 min muutoksia kuukaudessa. 19 €/kk (alv 0 %).

## Hinnat

- [Hinnat ja pakettien vertailu](${SITE.url}/hinnat): Kaikki hinnat ilmoitetaan ilman arvonlisäveroa (alv 0 %) ja sisältäen ALV 25,5 %.
- Sivustopaketit: Startti 149 €, Yritys 399 €, Laaja 899 € (alv 0 %). Sivujen uudistus alkaen 299 € (alv 0 %).
- Kuukausipalvelut: Ylläpito 19 €/kk, SEO 99 €/kk, GEO 99 €/kk, SEO + GEO 149 €/kk (alv 0 %).
- Lisätyöt: 49 €/h (alv 0 %).

## Yhteystiedot

- Sähköposti: ${SITE.email}
- [Yhteystiedot](${SITE.url}/yhteystiedot)
- [Meistä](${SITE.url}/meista)
- [Tietosuojaseloste](${SITE.url}/tietosuojaseloste)

## Huomioitavaa

- Emme lupaa ykkössijaa hakukoneissa emmekä takaa näkyvyyttä tekoälyvastauksissa.
- Ilmainen kartoitus sisältää nykyisten sivujen, SEO:n ja GEO-näkyvyyden läpikäynnin sekä kehitysehdotukset.
`

export function GET() {
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
