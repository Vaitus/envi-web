function Lectures() {
  const lectures = [
    {
      title: 'Základy odpadového hospodářství',
      description: 'Úvodní školení zaměřené na legislativu, třídění a nakládání s odpady. Ideální pro začátečníky a pracovníky odpovědné za odpadové hospodářství.',
      duration: '4 hodiny',
      price: '2 500 Kč',
      highlights: [
        'Přehled aktuální legislativy',
        'Základní druhy odpadů',
        'Povinnosti provozovatelů',
        'Vedení evidence',
      ],
    },
    {
      title: 'Pokročilé nakládání s odpady',
      description: 'Podrobné školení pro zkušené pracovníky. Zaměřuje se na komplexní řešení odpadového hospodářství a optimalizaci procesů.',
      duration: '6 hodin',
      price: '3 800 Kč',
      highlights: [
        'Detailní rozbor legislativy',
        'Nebezpečné odpady',
        'Optimalizace nákladů',
        'Audit odpadového hospodářství',
      ],
    },
    {
      title: 'Individuální konzultace',
      description: 'Konzultace na míru vašim specifickým potřebám. Řešíme konkrétní problémy a situace ve vaší firmě nebo organizaci.',
      duration: '2-8 hodin',
      price: 'Od 1 500 Kč',
      highlights: [
        'Individuální přístup',
        'Řešení konkrétních problémů',
        'Flexibilní termíny',
        'Online nebo osobně',
      ],
    },
  ]

  const handleBuyClick = (lectureTitle) => {
    alert('Pro objednání školení "' + lectureTitle + '" nás prosím kontaktujte prostřednictvím kontaktního formuláře nebo emailu.')
  }

  return (
    <div className="bg-gray-50">
      <section className="bg-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Školení a konzultace</h1>
          <p className="text-xl text-primary-100">
            Profesionální vzdělávání v oblasti odpadového hospodářství
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {lectures.map((lecture, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-xl transition-shadow"
              >
                <div className="bg-primary-600 text-white p-6">
                  <h3 className="text-2xl font-bold mb-2">{lecture.title}</h3>
                  <p className="text-primary-100">{lecture.duration}</p>
                </div>

                <div className="p-6 flex-grow">
                  <p className="text-gray-600 mb-6">{lecture.description}</p>

                  <h4 className="font-semibold text-gray-900 mb-3">Co se naučíte:</h4>
                  <ul className="space-y-2 mb-6">
                    {lecture.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-primary-700">
                      {lecture.price}
                    </span>
                  </div>
                  <button
                    onClick={() => handleBuyClick(lecture.title)}
                    className="w-full btn-primary"
                  >
                    Objednat školení
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-gray-900">
              Máte zájem o firemní školení?
            </h2>
            <p className="text-gray-600 mb-6">
              Nabízíme také školení na míru pro větší skupiny a celé týmy. 
              Kontaktujte nás pro individuální nabídku.
            </p>
            <a href="/kontakt" className="btn-secondary">
              Kontaktujte nás
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Lectures
