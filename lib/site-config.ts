export const SITE_URL = 'https://sivusi.com'
export const SITE_NAME = 'Sivusi.com'
export const CONTACT_EMAIL = 'joonas@sivusi.com'

export const PRICING = {
  websites: { from: 299, label: 'Uudet sivut & uudistus' },
  maintenance: { from: 29, label: 'Ylläpito', unit: 'kk' },
  fixes: { from: 49, label: 'Pienet korjaukset' },
} as const

export const FAQS = [
  {
    q: 'Millaiset verkkosivut toteutat?',
    a: 'Suunnittelen ja rakennan selkeät, nopeat ja mobiiliystävälliset verkkosivut pienyrityksille, yrittäjille ja yhdistyksille. Sivujen tarkoitus on kertoa nopeasti, mitä tarjoat, ja ohjata kävijä yhteydenottoon.',
  },
  {
    q: 'Voitko uudistaa nykyiset verkkosivuni?',
    a: 'Kyllä. Uudistan vanhentuneet sivut nykyaikaisiksi: uusi ilme, selkeämpi rakenne ja sujuvampi käyttö puhelimella. Tarvittaessa siirrän sisällön kokonaan uuteen, kevyempään alustaan.',
  },
  {
    q: 'Miten hinnoittelu toimii?',
    a: 'Kerron hinnan tai hinta-arvion ennen työn aloittamista. Verkkosivujen uudistus ja uudet sivut alkavat 299 eurosta + alv, ja pienistä korjauksista sovitaan erikseen. Ei piilokuluja.',
  },
  {
    q: 'Kuinka kauan uudistus kestää?',
    a: 'Aikataulu sovitaan aina erikseen sisällön ja laajuuden mukaan. Ennen aloitusta tiedät, milloin sivut ovat käytössä.',
  },
  {
    q: 'Pitääkö minun sitoutua kuukausisopimukseen?',
    a: 'Ei tarvitse. Voit tilata sivut tai uudistuksen kertatyönä. Jos haluat, hoidan myös päivitykset ja pienet muutokset kuukausimaksulla.',
  },
  {
    q: 'Autatko domainin ja hostingin kanssa?',
    a: 'Kyllä. Autan verkkotunnuksen, nimipalveluiden ja hostingin valinnassa sekä huolehdin julkaisusta puolestasi. Voit myös pyytää apua rikkinäisen sivuston korjaamiseen.',
  },
]

export const ARTICLES = [
  {
    slug: 'wordpress-ei-toimi',
    title: 'WordPress-sivusto ei toimi? Näin selvität yleisimmät ongelmat',
    description:
      'WordPress on suosittu, mutta välillä se temppuilee. Käyn läpi tyypillisimmät ongelmat: valkoinen ruutu, hitaus, päivitykset ja lisäosat. Opit tunnistamaan ongelman ja saat selkeät ohjeet ensiapuun.',
    category: 'WordPress',
  },
  {
    slug: 'sivun-nopeus',
    title: 'Miksi sivusto on hidas ja miksi se maksaa asiakkaita?',
    description:
      'Kävijä ei odota. Jos sivu ei ehdi näyttää mitään muutamassa sekunnissa, suurin osa lähtee pois. Käyn läpi yleisimmät syyt hitauteen ja mistä korjaus kannattaa aloittaa.',
    category: 'Nopeus',
  },
  {
    slug: 'domain-ja-dns',
    title: 'Domain ja DNS: Mitä ne ovat ja miksi ne ovat tärkeitä?',
    description:
      'Domain on verkkosivusi osoite ja DNS ohjaa liikenteen oikeaan paikkaan. Kerron yksinkertaisesti miten ne toimivat, mitä virheitä kannattaa välttää ja milloin kannattaa pyytää apua.',
    category: 'Domain & DNS',
  },
  {
    slug: 'verkkosivujen-tietoturva',
    title: 'Verkkosivujen tietoturva: 5 asiaa jotka jokaisen pitäisi tietää',
    description:
      'Tietoturva ei ole vain suurten yritysten asia. Käyn läpi viisi perusasiaa: SSL-sertifikaatti, päivitykset, salasanat, varmuuskopiot ja käyttöoikeudet. Pienetkin toimet tekevät ison eron.',
    category: 'Tietoturva',
  },
  {
    slug: 'sivu-ei-tuo-yhteydenottoja',
    title: 'Miksi kotisivu ei tuo yhteydenottoja? 6 yleistä syytä',
    description:
      'Sivulla on kävijöitä, mutta yhteydenottoja ei tule? Käyn läpi kuusi yleisintä syytä, jotka estävät kävijää ottamasta yhteyttä - ja mistä korjaus kannattaa aloittaa.',
    category: 'Konversio',
  },
]

export const SERVICES = {
  'verkkosivut-pienyritykselle': {
    title: 'Verkkosivut yritykselle',
    description:
      'Selkeät, modernit ja mobiiliystävälliset verkkosivut yrityksille, yhdistyksille ja asiantuntijoille. Alkaen 299 € + alv.',
    intro:
      'Yrityksesi tarvitsee verkkosivut, jotka kertovat nopeasti mitä tarjoat ja miten sinuun saa yhteyden. Rakennan sivuston, joka näyttää hyvältä, toimii puhelimella ja on helppo pitää ajan tasalla.',
    points: ['Selkeä rakenne ja tekstit', 'Mobiiliystävällinen toteutus', 'Yhteydenottoon ohjaavat sivut', 'Tekninen ylläpito saatavilla'],
    price: { minPrice: '299', unit: undefined },
  },
  'verkkosivujen-uudistus': {
    title: 'Verkkosivujen uudistus',
    description:
      'Vanhentuneiden verkkosivujen uudistus nykyaikaisiksi: uusi ilme, selkeämpi rakenne ja sujuvampi käyttö. Alkaen 299 € + alv.',
    intro:
      'Vanhat sivut voivat antaa yrityksestäsi väärän kuvan. Uudistan nykyiset verkkosivusi nykyaikaisiksi ja selkeämmiksi, jotta kävijä ymmärtää heti mitä tarjoat ja löytää tiensä yhteydenottoon.',
    points: ['Uusi ilme ja selkeämpi rakenne', 'Mobiiliystävällinen ja nopea toteutus', 'Nykyisen sisällön hyödyntäminen', 'Tekninen käyttöönotto ja julkaisu'],
    price: { minPrice: '299', unit: undefined },
  },
  'verkkosivujen-yllapito': {
    title: 'Verkkosivujen ylläpito',
    description: 'Verkkosivujen tekninen ylläpito ja pienet muutokset alk. 29 € + alv / kk.',
    intro:
      'Sinun ei tarvitse käyttää aikaa päivityksiin, korjauksiin tai pieniin sisältömuutoksiin. Huolehdin sovitusti verkkosivustosi toimivuudesta ja pidän sisällön ajan tasalla.',
    points: ['Alk. 29 € + alv / kk', 'Tekninen ylläpito', 'Pienet sisältömuutokset', 'Joustava palvelu ilman suurta aloitusmaksua'],
    price: { minPrice: '29', unit: 'kk' },
  },
  'verkkosivujen-korjaus': {
    title: 'Verkkosivujen korjaus',
    description: 'Yksittäiset verkkosivujen korjaukset ilman kuukausimaksua. Korjaa toimimaton, vanha tai sekava sivu.',
    intro:
      'Tarvitsetko vain yhden asian kuntoon? Korjaan esimerkiksi mobiilinäkymän, yhteydenottolomakkeen, etusivun rakenteen tai vanhentuneen sisällön ilman kuukausimaksua.',
    points: ['Yksittäinen sovittu työ', 'Ei kuukausimaksua', 'Selkeä hinta etukäteen', 'Sopii myös nykyisen sivuston korjaukseen'],
    price: { minPrice: '49', unit: undefined },
  },
} as const

export type ServiceSlug = keyof typeof SERVICES
