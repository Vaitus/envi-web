function About() {
  return (
    <div className="bg-gray-50">
      <section className="bg-primary-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">O nás</h1>
          <p className="text-xl text-primary-100">
            Váš partner v oblasti odpadového hospodářství
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-6 text-primary-700">
              Kdo jsme
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                Envi je specializovaná společnost zaměřená na poskytování odborných konzultací 
                a školení v oblasti odpadového hospodářství. Naším cílem je pomáhat firmám 
                a organizacím orientovat se v komplexní problematice nakládání s odpady.
              </p>
              <p>
                Nabízíme živá školení a konzultace, které jsou přizpůsobeny specifickým 
                potřebám našich klientů. Díky dlouholeté praxi a neustálému sledování 
                legislativních změn jsme schopni poskytovat aktuální a relevantní informace.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-700">
                Naše mise
              </h3>
              <p className="text-gray-600">
                Poskytovat kvalitní a aktuální školení v oblasti odpadového hospodářství, 
                která pomohou našim klientům efektivně a v souladu s legislativou 
                nakládat s odpady.
              </p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-primary-700">
                Naše hodnoty
              </h3>
              <p className="text-gray-600">
                Odbornost, profesionalita a individuální přístup k potřebám každého 
                klienta. Věříme v trvalý rozvoj a udržitelnost v oblasti životního 
                prostředí.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
