import { Link } from 'react-router-dom'

function Home() {
  const features = [
    {
      title: 'Odborné konzultace',
      description: 'Profesionální poradenství v oblasti odpadového hospodářství přizpůsobené vašim potřebám.',
      icon: '💼',
    },
    {
      title: 'Živá školení',
      description: 'Interaktivní školení s přímým kontaktem a možností klást dotazy.',
      icon: '🎓',
    },
    {
      title: 'Aktuální legislativa',
      description: 'Vždy aktuální informace o platné legislativě a změnách v oboru.',
      icon: '📋',
    },
  ]

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Odborné řešení pro odpadové hospodářství
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Konzultace a školení s odborníkem na míru vašim potřebám
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/skoleni" className="btn-primary bg-white text-primary-700 hover:bg-primary-50">
                Naše školení
              </Link>
              <Link to="/kontakt" className="btn-secondary border-white text-white hover:bg-primary-700">
                Kontaktujte nás
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900">
            Proč si vybrat Envi?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-primary-700">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
            Připraveni začít?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Kontaktujte nás ještě dnes a zjistěte, jak vám můžeme pomoci.
          </p>
          <Link to="/kontakt" className="btn-primary">
            Napište nám
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
