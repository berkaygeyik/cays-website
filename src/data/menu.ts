import type { MenuSection } from '../types/menu'

// NOT: Bazı kategorilerdeki görseller self-hosted, Unsplash lisanslı
// stok fotoğraflardır (gerçek Cays fotoğrafları değil) — kalıcı
// kullanım için onaylanmıştır (bkz. public/images/menu).
// alcohol-spritz.webp: Nadya Filatova / Unsplash (Unsplash License).
const breakfastImage = '/images/menu/breakfast.webp'
const breakfastImage2 = '/images/menu/breakfast-condiments-spread.jpg'
const breakfastImage3 = '/images/menu/breakfast-turkish-spread-2.jpg'

const pfannenImage = '/images/menu/pfannen-sucuk-egg.jpg'
const pfannenImage2 = '/images/menu/pfannen-baked-eggs-feta.jpg'
const pfannenImage3 = '/images/menu/pfannen-menemen-sucuk-plate.jpg'

const toastImage = '/images/menu/toast-sucuk-cheese-bowl.jpg'
const toastImage2 = '/images/menu/toast-plate.jpg'
const toastImage3 = '/images/menu/toast-cheese-pull.jpg'

const waffleImage = '/images/menu/waffles.webp'
const waffleImage2 = '/images/menu/waffle-strawberry-chocolate.webp'
const waffleImage3 = '/images/menu/waffle-nutella-blueberry.webp'

const cakeImage = '/images/menu/cakes.webp'
const cakeImage2 = '/images/menu/cake-cherry-pie-coffee.jpg'
const cakeImage3 = '/images/menu/cake-croissant-close-up.jpg'

const hotDrinksImage = '/images/menu/hot-drinks-turkish-coffee.jpg'
// Unsplash License: Anna Kumpan (Irish coffee), Gaby Dyson (mulled wine)
const hotDrinksImage2 = '/images/menu/hot-irish-coffee.webp'
const hotDrinksImage3 = '/images/menu/hot-mulled-wine.webp'

const coldDrinksImage = '/images/menu/cold-drinks-iced-tea-lemon-mint.jpg'
const coldDrinksImage2 = '/images/menu/cold-drinks-iced-coffee.jpg'
// Unsplash License: Annie Hatuanh (iced matcha)
const coldDrinksImage3 = '/images/menu/cold-iced-matcha.webp'

const spritzImage = '/images/menu/alcohol-spritz.webp'
const alcoholImage = '/images/menu/alcohol-beer-glass-indoor.jpg'
const alcoholImage2 = '/images/menu/alcohol-red-wine-pour.jpg'

const homemadeImage = '/images/gallery/gallery-28.webp'
const homemadeImage2 = '/images/menu/homemade-borek.webp' // Unsplash License: Ömer Haktan Bulut
const iceCreamImage = '/images/menu/ice-cream.webp'
const iceCreamImage2 = '/images/menu/ice-acai-bowl.webp' // Unsplash License: Vicky Ng
const iceCreamImage3 = '/images/gallery/gallery-26.jpg'

export const menuData: MenuSection[] = [
  {
    category: {
      en: 'Breakfast',
      de: 'Frühstück',
    },
    slug: 'breakfast',
    description: {
      en: 'Breakfast plates, Turkish-style morning favorites and small extras.',
      de: 'Frühstücksteller, türkische Morgenklassiker und kleine Extras.',
    },
    image: breakfastImage,
    images: [breakfastImage, breakfastImage2, breakfastImage3],
    items: [
      {
        name: {
          en: 'Sweet Breakfast',
          de: 'Süß',
        },
        price: 7.8,
        description: {
          en: '1 bread roll, butter, jam, honey, coffee or tea.',
          de: '1x Brötchen, Butter, Marmelade, Honig, Kaffee oder Tee.',
        },
      },
      {
        name: {
          en: 'Hearty Breakfast',
          de: 'Deftig',
        },
        price: 8.5,
        description: {
          en: '1 bread roll, butter, cheese, cold cuts of choice, tomato, cucumber, olives, coffee or tea.',
          de: '1x Brötchen, Butter, Käse, Wurst nach Wahl, Tomate, Gurke, Oliven, Kaffee oder Tee.',
        },
      },
      {
        name: {
          en: 'Vegetarian Breakfast',
          de: 'Vegetarisch',
        },
        price: 12.8,
        description: {
          en: '2 bread rolls, butter, jam, honey, four cheeses, tomato, cucumber, olives, fried vegetables, coffee or tea.',
          de: '2x Brötchen, Butter, Marmelade, Honig, viererlei Käse, Tomate, Gurke, Oliven, gebratenes Gemüse, Kaffee oder Tee.',
        },
      },
      {
        name: {
          en: 'Cays Breakfast',
          de: 'Cays Breakfast',
        },
        price: 17.5,
        description: {
          en: '2 bread rolls, butter, jam, honey, Nutella, four cheeses, tomato paste, olives, pastırma, Turkish lyoner, vegetables, tomatoes, cucumber, one pan of choice and Turkish tea.',
          de: '2x Brötchen, Butter, Marmelade, Honig, Nutella, viererlei Käse, Tomatenpaste, Oliven, Pastırma, türkische Lyoner, Gemüse, Tomaten, Gurke, eine Pfanne nach Wahl und türkischer Tee.',
        },
      },
      {
        name: {
          en: 'Serpme Breakfast',
          de: 'Serpme',
        },
        price: 16,
        description: {
          en: 'Turkish-style breakfast spread. Available from 2 people, price per person.',
          de: 'Türkisches Frühstück zum Teilen. Ab 2 Personen, Preis pro Person.',
        },
      },
      {
        name: {
          en: 'Bread Roll',
          de: 'Brötchen',
        },
        price: 1,
        description: {
          en: 'Extra bread roll.',
          de: 'Extra Brötchen.',
        },
      },
      {
        name: {
          en: 'Butter, Cream Cheese, Nutella or Jam',
          de: 'Butter, Frischkäse, Nutella oder Marmelade',
        },
        price: 1,
        description: {
          en: 'Small breakfast extra of your choice.',
          de: 'Kleines Frühstücksextra nach Wahl.',
        },
      },
      {
        name: {
          en: 'Turkish Lyoner, Ham, Salami or Pastırma',
          de: 'Türkische Lyoner, Schinken, Salami oder Pastırma',
        },
        price: 2,
        description: {
          en: 'Savory breakfast extra of your choice.',
          de: 'Herzhaftes Frühstücksextra nach Wahl.',
        },
      },
      {
        name: {
          en: 'Olives',
          de: 'Oliven',
        },
        price: 2,
        description: {
          en: 'Extra portion of olives.',
          de: 'Extra Portion Oliven.',
        },
      },
      {
        name: {
          en: 'Homemade Tomato Paste',
          de: 'Hausgemachte Tomatenpaste',
        },
        price: 3,
        description: {
          en: 'Homemade tomato paste as an extra side.',
          de: 'Hausgemachte Tomatenpaste als Extra.',
        },
      },
      {
        name: {
          en: 'Tomato and Cucumber',
          de: 'Tomate und Gurke',
        },
        price: 2,
        description: {
          en: 'Fresh tomato and cucumber.',
          de: 'Frische Tomate und Gurke.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Pans',
      de: 'Pfannen',
    },
    slug: 'pfannen',
    description: {
      en: 'Warm pan dishes served with a bread roll and a small tomato-cucumber side.',
      de: 'Warme Pfannengerichte inklusive Brötchen und einem Schälchen Tomate & Gurke.',
    },
    image: pfannenImage,
    images: [pfannenImage, pfannenImage2, pfannenImage3],
    items: [
      {
        name: {
          en: 'Fried Egg',
          de: 'Spiegelei',
        },
        price: 5.9,
        description: {
          en: 'Served with one bread roll and a small tomato-cucumber side.',
          de: 'Inkl. einem Brötchen und einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Scrambled Eggs',
          de: 'Rührei',
        },
        price: 5.9,
        description: {
          en: 'Served with one bread roll and a small tomato-cucumber side.',
          de: 'Inkl. einem Brötchen und einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Menemen',
          de: 'Menemen',
        },
        price: 6.9,
        description: {
          en: 'Turkish-style egg dish served with one bread roll and a small tomato-cucumber side.',
          de: 'Türkisches Eiergericht inkl. Brötchen und einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Fried Sucuk',
          de: 'Sucuk gebraten',
        },
        price: 6.9,
        description: {
          en: 'Fried Turkish garlic sausage with bread and a small side.',
          de: 'Gebratene Sucuk inkl. Brötchen und kleinem Schälchen.',
        },
      },
      {
        name: {
          en: 'Sucuk with Egg',
          de: 'Sucuk mit Ei',
        },
        price: 7.9,
        description: {
          en: 'Sucuk with egg, served warm in a pan.',
          de: 'Sucuk mit Ei, warm in der Pfanne serviert.',
        },
      },
      {
        name: {
          en: 'Pastırma with Egg',
          de: 'Pastırma mit Ei',
        },
        price: 7.9,
        description: {
          en: 'Pastırma with egg, served with bread and a small side.',
          de: 'Pastırma mit Ei, inkl. Brötchen und kleinem Schälchen.',
        },
      },
      {
        name: {
          en: 'Omelette of Choice',
          de: 'Omelett nach Wahl',
        },
        price: 7.9,
        description: {
          en: 'Omelette prepared to your choice.',
          de: 'Omelett nach Wahl.',
        },
      },
      {
        name: {
          en: 'Cays Pan',
          de: 'Cays Pfanne',
        },
        price: 8.9,
        description: {
          en: 'Fried vegetables with egg and cheese.',
          de: 'Gebratenes Gemüse mit Ei und Käse.',
        },
      },
      {
        name: {
          en: 'Cays Anatolia Pan',
          de: 'Cays Anatolia Pfanne',
        },
        price: 8.9,
        description: {
          en: 'Sucuk, egg, fried tomatoes and cheese.',
          de: 'Sucuk, Ei, gebratene Tomaten und Käse.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Toasties & Sandwich Rolls',
      de: 'Toastys & Belegte Brötchen',
    },
    slug: 'toasts',
    description: {
      en: 'Crispy toasties and filled bread rolls with savory ingredients.',
      de: 'Knusprige Toastys und belegte Brötchen mit herzhaften Zutaten.',
    },
    image: toastImage,
    images: [toastImage, toastImage2, toastImage3],
    items: [
      {
        name: {
          en: 'Toasty with Cheese',
          de: 'Toasty mit Käse',
        },
        price: 6.9,
        description: {
          en: 'Served with a small tomato-cucumber side.',
          de: 'Inkl. einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Toasty with Cheese and Sucuk',
          de: 'Toasty mit Käse & Sucuk',
        },
        price: 7.9,
        description: {
          en: 'Cheese and sucuk toasty with a small tomato-cucumber side.',
          de: 'Käse-Sucuk-Toasty inkl. einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Toasty with Cheese and Pastırma',
          de: 'Toasty mit Käse & Pastırma',
        },
        price: 7.9,
        description: {
          en: 'Cheese and pastırma toasty with a small tomato-cucumber side.',
          de: 'Käse-Pastırma-Toasty inkl. einem Schälchen Tomate & Gurke.',
        },
      },
      {
        name: {
          en: 'Cays Anatolia Toasty',
          de: 'Cays Anatolia Toasty',
        },
        price: 8.9,
        description: {
          en: 'Sucuk, egg and fried tomatoes, baked with cheese.',
          de: 'Sucuk, Ei und gebratene Tomaten, mit Käse überbacken.',
        },
      },
      {
        name: {
          en: 'Cays Special Toasty',
          de: 'Cays Spezial Toasty',
        },
        price: 8.9,
        description: {
          en: 'With fried vegetables, egg and cheese.',
          de: 'Mit gebratenem Gemüse, Ei und Käse.',
        },
      },
      {
        name: {
          en: 'Bread Roll with Cheese',
          de: 'Brötchen mit Käse',
        },
        price: 3.9,
        description: {
          en: 'Filled bread roll with cheese.',
          de: 'Belegtes Brötchen mit Käse.',
        },
      },
      {
        name: {
          en: 'Bread Roll with Cheese and Cold Cuts',
          de: 'Brötchen mit Käse und Wurst nach Wahl',
        },
        price: 4.5,
        description: {
          en: 'Filled bread roll with cheese and cold cuts of your choice.',
          de: 'Belegtes Brötchen mit Käse und Wurst nach Wahl.',
        },
      },
      {
        name: {
          en: 'Cays Combo',
          de: 'Cays Kombi',
        },
        price: 6.5,
        description: {
          en: 'Bread roll with cheese and cold cuts of your choice, plus coffee or tea.',
          de: 'Brötchen mit Käse und Wurst nach Wahl, dazu Kaffee oder Tee.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Homemade',
      de: 'Hausgemacht',
    },
    slug: 'homemade',
    description: {
      en: 'Freshly prepared specialties from our kitchen, like börek and manti.',
      de: 'Frisch zubereitete Spezialitäten aus unserer Küche, wie Börek und Manti.',
    },
    image: homemadeImage,
    images: [homemadeImage, homemadeImage2],
    items: [
      {
        name: {
          en: 'Börek Cay Menu',
          de: 'Börek Cay Menü',
        },
        price: 6.9,
        description: {
          en: '1 piece of homemade börek with cucumber, tomato and olives, plus 1 Turkish çay.',
          de: '1 Stück hausgemachter Börek mit Gurke, Tomate und Oliven, dazu 1 türkischer Çay.',
        },
      },
      {
        name: {
          en: 'Homemade Manti',
          de: 'Hausgemachte Manti',
        },
        price: 12.9,
        description: {
          en: 'Small dumplings filled with minced meat, served with garlic yogurt and paprika butter.',
          de: 'Kleine Teigtaschen mit Hackfleisch, Knoblauchjoghurt und Paprikabutter.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Waffles',
      de: 'Waffeln',
    },
    slug: 'waffles',
    description: {
      en: 'Sweet waffles with classic toppings, fruit, ice cream and chocolate.',
      de: 'Süße Waffeln mit klassischen Toppings, Früchten, Eis und Schokolade.',
    },
    image: waffleImage,
    images: [waffleImage, waffleImage2, waffleImage3],
    items: [
      {
        name: {
          en: 'Waffle with Cinnamon and Sugar',
          de: 'Waffel mit Zimt und Zucker',
        },
        price: 3.9,
        description: {
          en: 'Classic waffle with cinnamon and sugar.',
          de: 'Klassische Waffel mit Zimt und Zucker.',
        },
      },
      {
        name: {
          en: 'Waffle with Powdered Sugar',
          de: 'Waffel mit Puderzucker',
        },
        price: 3.9,
        description: {
          en: 'Classic waffle with powdered sugar.',
          de: 'Klassische Waffel mit Puderzucker.',
        },
      },
      {
        name: {
          en: 'Waffle with Apple Sauce or Nutella',
          de: 'Waffel mit Apfelmus oder Nutella',
        },
        price: 4.9,
        description: {
          en: 'Waffle served with apple sauce or Nutella.',
          de: 'Waffel mit Apfelmus oder Nutella.',
        },
      },
      {
        name: {
          en: 'Waffle with Seasonal Fruit',
          de: 'Waffel mit Früchten der Saison',
        },
        price: 5.9,
        description: {
          en: 'Waffle with seasonal fruit.',
          de: 'Waffel mit Früchten der Saison.',
        },
      },
      {
        name: {
          en: 'Cays Berry Bueno Waffle',
          de: 'Cays Berry Bueno Waffel',
        },
        price: 6.9,
        description: {
          en: 'With Kinder Bueno and fresh strawberries.',
          de: 'Mit Kinder Bueno und frischen Erdbeeren.',
        },
      },
      {
        name: {
          en: 'Cays Wonder Waffle',
          de: 'Cays Wonder Waffel',
        },
        price: 7.9,
        description: {
          en: 'With one scoop of ice cream, Kinder chocolate, fruit and chocolate sauce.',
          de: 'Mit 1 Kugel Eis, Kinderschokolade, Früchten und Schokosoße.',
        },
      },
      {
        name: {
          en: 'Cays Dubai Style Waffle',
          de: 'Cays Dubai Style Waffel',
        },
        price: 8.5,
        description: {
          en: 'Chocolate and pistachio ice cream, pistachios, pistachio topping and chocolate sauce.',
          de: 'Schokoladen- und Pistazieneis, Pistazien, Pistazien-Topping und Schokosoße.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Ice Cream',
      de: 'Eis',
    },
    slug: 'ice-cream',
    description: {
      en: 'Homemade ice cream, sundaes and our açaí bowl.',
      de: 'Hausgemachtes Eis, Eisbecher und unsere Açaí Bowl.',
    },
    image: iceCreamImage,
    images: [iceCreamImage, iceCreamImage2, iceCreamImage3],
    items: [
      {
        name: {
          en: 'Scoop of Ice Cream',
          de: 'Eiskugel',
        },
        price: 1.9,
        description: {
          en: 'Homemade ice cream, flavors of the day. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Hausgemachtes Eis, Sorten nach Tagesangebot. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Spaghetti Ice Cream',
          de: 'Spaghettieis',
        },
        price: 8.5,
        description: {
          en: 'Classic spaghetti ice cream. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Klassisches Spaghettieis. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Strawberry Sundae',
          de: 'Erdbeerbecher',
        },
        price: 9.8,
        description: {
          en: 'Vanilla ice cream, fresh strawberries, strawberry sauce and cream. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Vanilleeis, frische Erdbeeren, Erdbeersoße und Sahne. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Banana Split',
          de: 'Bananensplit',
        },
        price: 9.8,
        description: {
          en: 'Banana, vanilla and chocolate ice cream, chocolate sauce and cream. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Banane, Vanille- und Schokoladeneis, Schokosoße und Sahne. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Fruit Sundae',
          de: 'Früchte Becher',
        },
        price: 9.8,
        description: {
          en: 'Ice cream sundae with fruit. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Eisbecher mit Früchten. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Mickey Mouse Sundae',
          de: 'Mickey-Maus-Becher',
        },
        price: 6.5,
        description: {
          en: 'For our little guests. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Für unsere kleinen Gäste. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
      {
        name: {
          en: 'Açaí Bowl',
          de: 'Açaí Bowl',
        },
        price: 8.9,
        description: {
          en: 'With açaí ice cream, fresh fruit and granola. Add cream +€0.80 or a waffle +€0.50.',
          de: 'Mit Açaí-Eis, frischen Früchten und Granola. Sahne +0,80 € oder Waffel +0,50 € möglich.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Cakes',
      de: 'Kuchen',
    },
    slug: 'cakes',
    description: {
      en: 'Homemade cakes from our cake counter. The selection changes regularly.',
      de: 'Hausgemachte Kuchen von unserer Kuchentheke. Das Angebot wechselt regelmäßig.',
    },
    note: {
      title: {
        en: 'Cake of the day & surprises',
        de: 'Kuchen des Tages & Überraschungen',
      },
      text: {
        en: 'Besides the cakes listed here, we often have a cake of the day or cake of the week, and sometimes a little surprise. Just ask at the counter.',
        de: 'Neben den hier aufgeführten Kuchen gibt es oft einen Kuchen des Tages oder der Woche und manchmal eine kleine Überraschung. Fragen Sie einfach an der Theke.',
      },
    },
    image: cakeImage,
    images: [cakeImage, cakeImage2, cakeImage3],
    items: [
      {
        name: {
          en: 'Bienenstich',
          de: 'Bienenstich',
        },
        price: 3.5,
        description: {
          en: 'Classic cake slice.',
          de: 'Klassisches Kuchenstück.',
        },
      },
      {
        name: {
          en: 'Apple Crumble Cake',
          de: 'Apfelstreusel',
        },
        price: 3.5,
        description: {
          en: 'Apple crumble cake slice.',
          de: 'Apfelstreusel-Kuchenstück.',
        },
      },
      {
        name: {
          en: 'Croissant',
          de: 'Croissant',
        },
        price: 1.9,
        description: {
          en: 'Fresh croissant.',
          de: 'Frisches Croissant.',
        },
      },
      {
        name: {
          en: 'Cheesecake',
          de: 'Käsekuchen',
        },
        price: 3.5,
        description: {
          en: 'Classic cheesecake slice.',
          de: 'Klassisches Käsekuchen-Stück.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Hot Drinks',
      de: 'Heißgetränke',
    },
    slug: 'hot-drinks',
    description: {
      en: 'Coffee, tea, Turkish coffee and warm comforting classics.',
      de: 'Kaffee, Tee, türkischer Kaffee und warme Klassiker.',
    },
    image: hotDrinksImage,
    images: [hotDrinksImage, hotDrinksImage2, hotDrinksImage3],
    items: [
      {
        name: {
          en: 'Kaffee Creme',
          de: 'Kaffee Creme',
        },
        price: 2.8,
        description: {
          en: 'Classic coffee crema.',
          de: 'Klassischer Kaffee mit Crema.',
        },
      },
      {
        name: {
          en: 'Large Coffee',
          de: 'Großer Kaffee',
        },
        price: 3.7,
        description: {
          en: 'Large cup of coffee.',
          de: 'Großer Kaffee.',
        },
      },
      {
        name: {
          en: 'Cappuccino',
          de: 'Cappuccino',
        },
        price: 3.3,
        description: {
          en: 'Espresso with milk foam.',
          de: 'Espresso mit Milchschaum.',
        },
      },
      {
        name: {
          en: 'Latte Macchiato',
          de: 'Latte Macchiato',
        },
        price: 3.9,
        description: {
          en: 'Layered coffee with milk.',
          de: 'Geschichteter Kaffee mit Milch.',
        },
      },
      {
        name: {
          en: 'Milk Coffee',
          de: 'Milchkaffee',
        },
        price: 3.8,
        description: {
          en: 'Coffee with milk.',
          de: 'Kaffee mit Milch.',
        },
      },
      {
        name: {
          en: 'Hot Chocolate',
          de: 'Heiße Schokolade',
        },
        price: 3.5,
        description: {
          en: 'Warm chocolate drink.',
          de: 'Warmes Schokoladengetränk.',
        },
      },
      {
        name: {
          en: 'Espresso',
          de: 'Espresso',
        },
        price: 2.6,
        description: {
          en: 'Classic espresso.',
          de: 'Klassischer Espresso.',
        },
      },
      {
        name: {
          en: 'Espresso Chocolate',
          de: 'Espresso Schokolade',
        },
        price: 3.5,
        description: {
          en: 'Espresso with chocolate.',
          de: 'Espresso mit Schokolade.',
        },
      },
      {
        name: {
          en: 'Double Espresso',
          de: 'Doppelter Espresso',
        },
        price: 3.5,
        description: {
          en: 'Double espresso.',
          de: 'Doppelter Espresso.',
        },
      },
      {
        name: {
          en: 'Espresso Macchiato',
          de: 'Espresso Macchiato',
        },
        price: 2.9,
        description: {
          en: 'Espresso with a small amount of milk foam.',
          de: 'Espresso mit etwas Milchschaum.',
        },
      },
      {
        name: {
          en: 'Assorted Teas',
          de: 'Verschiedene Teesorten',
        },
        price: 3,
        description: {
          en: 'Black, herbal, rooibos, peppermint, green or fruit tea.',
          de: 'Schwarztee, Kräutertee, Rooibos, Pfefferminze, Grüntee oder Früchtetee.',
        },
      },
      {
        name: {
          en: 'Salep',
          de: 'Salep',
        },
        price: 3.5,
        description: {
          en: 'Warm Turkish milk drink.',
          de: 'Warmes türkisches Milchgetränk.',
        },
      },
      {
        name: {
          en: 'Turkish Coffee',
          de: 'Türkischer Kaffee',
        },
        price: 3.5,
        description: {
          en: 'Traditional Turkish coffee.',
          de: 'Traditioneller türkischer Kaffee.',
        },
      },
      {
        name: {
          en: 'Small Turkish Black Tea',
          de: 'Türkischer Schwarztee klein',
        },
        price: 2,
        description: {
          en: 'Small glass of Turkish black tea.',
          de: 'Kleines Glas türkischer Schwarztee.',
        },
      },
      {
        name: {
          en: 'Large Turkish Black Tea',
          de: 'Türkischer Schwarztee groß',
        },
        price: 2.6,
        description: {
          en: 'Large glass of Turkish black tea.',
          de: 'Großes Glas türkischer Schwarztee.',
        },
      },
      {
        name: {
          en: 'Oralet',
          de: 'Oralet',
        },
        price: 2,
        description: {
          en: 'Turkish instant tea.',
          de: 'Türkischer Instant-Tee.',
        },
      },
      {
        name: {
          en: 'Irish Coffee',
          de: 'Irish Coffee',
        },
        price: 6.9,
        description: {
          en: 'With real whiskey, strong coffee and cream.',
          de: 'Mit echtem Whiskey, starkem Kaffee und Sahne.',
        },
      },
      {
        name: {
          en: 'Mulled Wine',
          de: 'Glühwein',
        },
        price: 4.5,
        description: {
          en: 'Warm spiced mulled wine.',
          de: 'Heißer, gewürzter Glühwein.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Cold Drinks',
      de: 'Kaltgetränke',
    },
    slug: 'cold-drinks',
    description: {
      en: 'Soft drinks, iced tea, juices, water and refreshing bottled drinks.',
      de: 'Softdrinks, Eistee, Säfte, Wasser und erfrischende Flaschengetränke.',
    },
    image: coldDrinksImage,
    images: [coldDrinksImage, coldDrinksImage2, coldDrinksImage3],
    items: [
      {
        name: {
          en: 'Coca Cola / Fanta / Mezzo Mix / Sprite',
          de: 'Coca Cola / Fanta / Mezzo Mix / Sprite',
        },
        price: 3.9,
        description: {
          en: '0.33 l bottle.',
          de: '0,33 l Flasche.',
        },
      },
      {
        name: {
          en: 'Elephant Bay Iced Tea',
          de: 'Eistee Elephant Bay',
        },
        price: 3.9,
        description: {
          en: '0.33 l. Peach, lemon, blueberry, pomegranate, mango-pineapple, cherry, melon or passion fruit.',
          de: '0,33 l. Pfirsich, Zitrone, Heidelbeere, Granatapfel, Mango-Ananas, Kirsche, Melone oder Passionsfrucht.',
        },
      },
      {
        name: {
          en: 'Juice Spritzer',
          de: 'Saftschorle',
        },
        price: 3.5,
        description: {
          en: '0.25 l. Apple, blackcurrant or orange.',
          de: '0,25 l. Apfel, Johannisbeere oder Orange.',
        },
      },
      {
        name: {
          en: 'Juices',
          de: 'Säfte',
        },
        price: 3.5,
        description: {
          en: '0.25 l. Multivitamin, orange or apple.',
          de: '0,25 l. Multivitamin, Orange oder Apfel.',
        },
      },
      {
        name: {
          en: 'Orangina Red & Yellow',
          de: 'Orangina rot & gelb',
        },
        price: 3.8,
        description: {
          en: '0.25 l bottle.',
          de: '0,25 l Flasche.',
        },
      },
      {
        name: {
          en: 'Vio Still Water',
          de: 'Vio Stilles Wasser',
        },
        price: 3.2,
        description: {
          en: '0.25 l bottle.',
          de: '0,25 l Flasche.',
        },
      },
      {
        name: {
          en: 'San Pellegrino Mineral Water',
          de: 'San Pellegrino Mineral Wasser',
        },
        price: 3.2,
        description: {
          en: '0.25 l bottle.',
          de: '0,25 l Flasche.',
        },
      },
      {
        name: {
          en: 'Thomas Henry',
          de: 'Thomas Henry',
        },
        price: 3.5,
        description: {
          en: '0.25 l. Bitter lemon, ginger ale or tonic water.',
          de: '0,25 l. Bitter Lemon, Ginger Ale oder Tonic Water.',
        },
      },
      {
        name: {
          en: 'Red Bull',
          de: 'Red Bull',
        },
        price: 4.2,
        description: {
          en: '0.25 l. Changing varieties.',
          de: '0,25 l. Wechselnde Sorten.',
        },
      },
      {
        name: {
          en: 'Iced Matcha',
          de: 'Iced Matcha',
        },
        price: 5.9,
        description: {
          en: 'Classic iced matcha.',
          de: 'Klassischer Iced Matcha.',
        },
      },
      {
        name: {
          en: 'Strawberry Matcha',
          de: 'Strawberry Matcha',
        },
        price: 6.9,
        description: {
          en: 'Iced matcha with strawberry.',
          de: 'Iced Matcha mit Erdbeere.',
        },
      },
      {
        name: {
          en: 'Mango Matcha',
          de: 'Mango Matcha',
        },
        price: 6.9,
        description: {
          en: 'Iced matcha with mango.',
          de: 'Iced Matcha mit Mango.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Beer, Sparkling Wine & Wine',
      de: 'Bier, Sekt & Wein',
    },
    slug: 'alcohol',
    description: {
      en: 'Beer, sparkling wine, wine spritzers and selected wines.',
      de: 'Bier, Sekt, Weinschorlen und ausgewählte Weine.',
    },
    image: alcoholImage,
    images: [alcoholImage, alcoholImage2],
    items: [
      {
        name: {
          en: 'Waldhaus Pils',
          de: 'Waldhaus Pils',
        },
        price: 3.8,
        description: {
          en: '0.33 l beer.',
          de: '0,33 l Bier.',
        },
      },
      {
        name: {
          en: 'Waldhaus Wheat Beer',
          de: 'Waldhaus Weizen',
        },
        price: 3.8,
        description: {
          en: '0.33 l wheat beer.',
          de: '0,33 l Weizenbier.',
        },
      },
      {
        name: {
          en: 'Waldhaus Radler',
          de: 'Waldhaus Radler',
        },
        price: 3.8,
        description: {
          en: '0.33 l radler.',
          de: '0,33 l Radler.',
        },
      },
      {
        name: {
          en: 'Waldhaus Pils Alcohol-Free',
          de: 'Waldhaus Pils alkoholfrei',
        },
        price: 3.8,
        description: {
          en: '0.33 l alcohol-free beer.',
          de: '0,33 l alkoholfreies Bier.',
        },
      },
      {
        name: {
          en: 'Cola Wheat Beer',
          de: 'Cola Weizen',
        },
        price: 4.5,
        description: {
          en: '0.5 l cola wheat beer.',
          de: '0,5 l Cola Weizen.',
        },
      },
      {
        name: {
          en: 'Desperados',
          de: 'Desperados',
        },
        price: 4.6,
        description: {
          en: '0.33 l bottle.',
          de: '0,33 l Flasche.',
        },
      },
      {
        name: {
          en: 'Prosecco',
          de: 'Prosecco',
        },
        price: 6.9,
        description: {
          en: '0.20 l glass.',
          de: '0,20 l Glas.',
        },
      },
      {
        name: {
          en: 'Piccolo Sparkling Wine',
          de: 'Piccolo Sekt',
        },
        price: 5.9,
        description: {
          en: '0.20 l bottle.',
          de: '0,20 l Flasche.',
        },
      },
      {
        name: {
          en: 'White Wine Spritzer Sweet / Sour',
          de: 'Weißwein Schorle süß / sauer',
        },
        price: 3.8,
        description: {
          en: '0.25 l wine spritzer.',
          de: '0,25 l Weinschorle.',
        },
      },
      {
        name: {
          en: 'Red Wine Spritzer Sweet / Sour',
          de: 'Rotwein Schorle süß / sauer',
        },
        price: 3.8,
        description: {
          en: '0.25 l wine spritzer.',
          de: '0,25 l Weinschorle.',
        },
      },
      {
        name: {
          en: 'Weißherbst Spritzer Sweet / Sour',
          de: 'Weißherbst Schorle süß / sauer',
        },
        price: 3.8,
        description: {
          en: '0.25 l wine spritzer.',
          de: '0,25 l Weinschorle.',
        },
      },
      {
        name: {
          en: 'White Wine “echt süß”',
          de: 'Weißwein „echt süß“',
        },
        price: 5.5,
        description: {
          en: '0.25 l glass.',
          de: '0,25 l Glas.',
        },
      },
      {
        name: {
          en: 'White Wine “Haltinger Gutedel”',
          de: 'Weißwein „Haltinger Gutedel“',
        },
        price: 5.5,
        description: {
          en: '0.25 l glass.',
          de: '0,25 l Glas.',
        },
      },
      {
        name: {
          en: 'Red Wine “echt süß”',
          de: 'Rotwein „echt süß“',
        },
        price: 5.5,
        description: {
          en: '0.25 l glass.',
          de: '0,25 l Glas.',
        },
      },
      {
        name: {
          en: 'Rosé Wine “echt süß”',
          de: 'Rosé Wein „echt süß“',
        },
        price: 5.5,
        description: {
          en: '0.25 l glass.',
          de: '0,25 l Glas.',
        },
      },
      {
        name: {
          en: 'Red Wine “Primitivo”',
          de: 'Rotwein „Primitivo“',
        },
        price: 6.9,
        description: {
          en: '0.25 l glass.',
          de: '0,25 l Glas.',
        },
      },
    ],
  },
  {
    category: {
      en: 'Spritz',
      de: 'Spritz',
    },
    slug: 'spritz',
    description: {
      en: 'Refreshing spritz classics and aperitifs.',
      de: 'Erfrischende Spritz-Klassiker und Aperitifs.',
    },
    image: spritzImage,
    images: [spritzImage],
    items: [
      {
        name: {
          en: 'Aperol Spritz',
          de: 'Aperol Spritz',
        },
        price: 7.9,
        description: {
          en: 'Aperol, prosecco, soda water and orange slice.',
          de: 'Aperol, Prosecco, Sodawasser, Orangenschnitz.',
        },
      },
      {
        name: {
          en: 'Campari Spritz',
          de: 'Campari Spritz',
        },
        price: 7.9,
        description: {
          en: 'Campari, prosecco, soda water and orange slice.',
          de: 'Campari, Prosecco, Sodawasser, Orangenschnitz.',
        },
      },
      {
        name: {
          en: 'Sarti Spritz',
          de: 'Sarti Spritz',
        },
        price: 7.9,
        description: {
          en: 'Sarti Rosa with blood orange, prosecco, soda water and lime slice.',
          de: 'Sarti Rosa mit Blutorange, Prosecco, Sodawasser, Limettenscheibe.',
        },
      },
      {
        name: {
          en: 'Sarti Lemon Spritz',
          de: 'Sarti Lemon Spritz',
        },
        price: 7.9,
        description: {
          en: 'Sarti Rosa, bitter lemon and grapefruit slice.',
          de: 'Sarti Rosa, Bitter Lemon, Grapefruitschnitz.',
        },
      },
      {
        name: {
          en: 'Hugo',
          de: 'Hugo',
        },
        price: 7.9,
        description: {
          en: 'Refreshing aperitif classic.',
          de: 'Erfrischender Aperitif-Klassiker.',
        },
      },
      {
        name: {
          en: 'Lillet',
          de: 'Lillet',
        },
        price: 7.9,
        description: {
          en: 'Classic aperitif.',
          de: 'Klassischer Aperitif.',
        },
      },
    ],
  },
]