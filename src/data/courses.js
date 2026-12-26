// Shared by the website and the server, so the price charged is the price shown.
// A course without `price` cannot be paid online and leads to the contact form.
export const courses = [
  {
    slug: 'zaklady',
    title: 'Základy odpadového hospodářství',
    description: 'Úvodní školení zaměřené na legislativu, třídění a nakládání s odpady. Ideální pro začátečníky a pracovníky odpovědné za odpadové hospodářství.',
    duration: '4 hodiny',
    price: 2500,
    priceLabel: '2 500 Kč',
    highlights: [
      'Přehled aktuální legislativy',
      'Základní druhy odpadů',
      'Povinnosti provozovatelů',
      'Vedení evidence',
    ],
  },
  {
    slug: 'pokrocile',
    title: 'Pokročilé nakládání s odpady',
    description: 'Podrobné školení pro zkušené pracovníky. Zaměřuje se na komplexní řešení odpadového hospodářství a optimalizaci procesů.',
    duration: '6 hodin',
    price: 3800,
    priceLabel: '3 800 Kč',
    highlights: [
      'Detailní rozbor legislativy',
      'Nebezpečné odpady',
      'Optimalizace nákladů',
      'Audit odpadového hospodářství',
    ],
  },
  {
    slug: 'konzultace',
    title: 'Individuální konzultace',
    description: 'Konzultace na míru vašim specifickým potřebám. Řešíme konkrétní problémy a situace ve vaší firmě nebo organizaci.',
    duration: '2-8 hodin',
    price: null,
    priceLabel: 'Od 1 500 Kč',
    highlights: [
      'Individuální přístup',
      'Řešení konkrétních problémů',
      'Flexibilní termíny',
      'Online nebo osobně',
    ],
  },
]

export const findCourse = (slug) => courses.find((course) => course.slug === slug)
