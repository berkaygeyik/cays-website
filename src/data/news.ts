import type { LocalizedText } from '../types/menu'

// Poster announcements shown in the "New at Cays" strip on the home page.
// To add or change one: put a WebP (~1024 px wide) into public/images/news/
// and add/edit an entry below. The poster itself stays as designed (German);
// only the title + caption underneath follow the selected language.
export type NewsItem = {
  id: string
  image: string
  width: number
  height: number
  title: LocalizedText
  caption: LocalizedText
}

export const newsItems: NewsItem[] = [
  {
    id: 'salep',
    image: '/images/news/news-salep.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Salep', de: 'Salep' },
    caption: {
      en: 'The traditional winter drink — creamy and gently warming.',
      de: 'Das traditionelle Wintergetränk – cremig und wohlig warm.',
    },
  },
  {
    id: 'boerek',
    image: '/images/news/news-boerek.webp',
    width: 1055,
    height: 1491,
    title: { en: 'Cay’s Börek', de: 'Cay’s Börek' },
    caption: {
      en: 'New on the menu: crispy, hearty börek with Turkish tea.',
      de: 'Neu im Menü: knuspriger, herzhafter Börek mit türkischem Çay.',
    },
  },
  {
    id: 'manti',
    image: '/images/news/news-manti.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Homemade Manti', de: 'Hausgemachte Manti' },
    caption: {
      en: 'Freshly prepared with love, following a traditional recipe.',
      de: 'Frisch und mit Liebe zubereitet – nach traditioneller Rezeptur.',
    },
  },
  {
    id: 'acai-bowl',
    image: '/images/news/news-acai-bowl.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Acai Bowl', de: 'Acai Bowl' },
    caption: {
      en: 'Acai bowl with acai ice cream — fruity, creamy, natural.',
      de: 'Acai Bowl mit Acai Eis – fruchtig, cremig, natürlich.',
    },
  },
  {
    id: 'matcha',
    image: '/images/news/news-matcha.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Matcha', de: 'Matcha' },
    caption: {
      en: 'Matcha in three flavours: strawberry, mango and classic.',
      de: 'Matcha in drei Sorten: Erdbeere, Mango und Classic.',
    },
  },
  {
    id: 'irish-coffee',
    image: '/images/news/news-irish-coffee.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Irish Coffee', de: 'Irish Coffee' },
    caption: {
      en: 'With whiskey, strong coffee and cream.',
      de: 'Mit Whiskey, starkem Kaffee und feiner Sahne.',
    },
  },
  {
    id: 'to-go',
    image: '/images/news/news-to-go.webp',
    width: 1024,
    height: 1536,
    title: { en: 'Everything to go', de: 'Alles auch to go' },
    caption: {
      en: 'Take your favourites with you.',
      de: 'Nimm deine Lieblinge einfach mit.',
    },
  },
]
