import { Link } from 'react-router-dom'

function NewsletterConfirmed() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Odběr je potvrzen</h1>
      <p className="text-xl text-gray-600 mb-8">Děkujeme, budeme vám posílat novinky a tipy.</p>
      <Link to="/" className="inline-block btn-primary">
        Zpět na úvod
      </Link>
    </section>
  )
}

export default NewsletterConfirmed
