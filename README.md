# Sivusi.com

Sivusi.comin verkkosivusto: nettisivut, sivujen uudistus, SEO, GEO ja ylläpito suomalaisille pk-yrityksille.

## Kehitys

```bash
pnpm install
pnpm dev
```

Sivusto avautuu osoitteessa http://localhost:3000.

## Rakenne

- `app/` – sivut (etusivu, palvelusivut, hinnat, meistä, yhteystiedot, tietosuojaseloste) sekä SEO-tiedostot (`sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `llms.txt`).
- `components/` – sivuston osiot: header, footer, hero, palvelut, prosessi, UKK, CTA ja puhelinmockupin kartoituslomake.
- `lib/pricing.ts` – kaikki hinnat ja ALV-laskenta yhdessä paikassa.
- `lib/site.ts` – sivuston perustiedot ja navigaatio.
- `app/api/consultation/route.ts` – ilmaisen kartoituksen lomakkeen vastaanotto.

## Kartoituslomake

Lomake lähettää pyynnöt `POST /api/consultation` -rajapintaan, joka validoi tiedot, suodattaa roskapostia (hunajapurkki, aikaleima, yksinkertainen määrärajoitus) ja lähettää sähköpostin Resendin kautta.

Sähköpostilähetys vaatii `RESEND_API_KEY`-ympäristömuuttujan (ks. `.env.example`). Lähettäjän domain `sivusi.com` on vahvistettava Resendissä. Ilman avainta:

- kehitysympäristössä pyynnöt tallennetaan tiedostoon `os.tmpdir()/sivusi-kartoitus.jsonl` ja lomake näyttää onnistumisen,
- tuotannossa rajapinta palauttaa virheen, jonka lomake näyttää käyttäjälle sähköpostiosoitteen kera.

## Build

```bash
pnpm build
```
