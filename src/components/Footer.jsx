import Newsletter from './Newsletter'
import { Link } from 'react-router-dom'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Envi</h3>
            <p className="text-primary-100">
              Odborné konzultace a školení v oblasti odpadového hospodářství.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Rychlé odkazy</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-100 hover:text-white transition-colors">
                  Domů
                </Link>
              </li>
              <li>
                <Link to="/o-nas" className="text-primary-100 hover:text-white transition-colors">
                  O nás
                </Link>
              </li>
              <li>
                <Link to="/skoleni" className="text-primary-100 hover:text-white transition-colors">
                  Školení
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-primary-100 hover:text-white transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <Newsletter />
          </div>
        </div>

        <div className="border-t border-primary-800 pt-8 text-center text-primary-100">
          <p>&copy; {currentYear} Envi. Všechna práva vyhrazena.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
