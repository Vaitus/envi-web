import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { findCourse } from '../data/courses'

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent'

const fields = [
  { name: 'firstName', label: 'Jméno', type: 'text', autoComplete: 'given-name', required: true },
  { name: 'lastName', label: 'Příjmení', type: 'text', autoComplete: 'family-name', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Telefon', type: 'tel', autoComplete: 'tel', required: false },
]

const errorMessages = {
  invalid_name: 'Vyplňte prosím jméno a příjmení.',
  invalid_email: 'Zkontrolujte prosím email.',
  invalid_phone: 'Zkontrolujte prosím telefon, například +420 123 456 789.',
}

function Order() {
  const course = findCourse(useParams().slug)
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
    // The browser can restore this page as it was left when the visitor comes back from GoPay.
    const reset = () => setSubmitting(false)
    window.addEventListener('pageshow', reset)
    return () => window.removeEventListener('pageshow', reset)
  }, [])

  if (!course?.price) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-6 text-gray-900">Toto školení nelze objednat online</h1>
        <Link to="/skoleni" className="inline-block btn-primary">Zpět na školení</Link>
      </div>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    let result = {}
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ course: course.slug, ...formData }),
      })
      result = await response.json()
    } catch {
      // The general message below covers an unreachable server.
    }
    if (result.gatewayUrl) {
      window.location.assign(result.gatewayUrl)
      return
    }
    setError(errorMessages[result.error] ?? 'Platbu se nepodařilo zahájit, nic jsme vám neúčtovali. Zkuste to prosím později.')
    setSubmitting(false)
  }

  return (
    <div className="bg-gray-50">
      <section className="bg-primary-700 text-white py-16">
        <div className="max-w-xl mx-auto px-4">
          <h1 className="text-4xl font-bold">Objednávka školení</h1>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-xl mx-auto px-4">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{course.title}</h2>
              <p className="text-gray-600 mt-1">{course.duration}, 1 účastník</p>
            </div>
            <p className="text-2xl font-bold text-primary-700 whitespace-nowrap">{course.priceLabel}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {fields.map(({ name, label, required, ...input }) => (
              <div key={name}>
                <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-2">
                  {label}{required && ' *'}
                </label>
                <input
                  {...input}
                  id={name}
                  name={name}
                  required={required}
                  value={formData[name]}
                  onChange={(e) => {
                    setFormData({ ...formData, [name]: e.target.value })
                    setError('')
                  }}
                  className={inputClass}
                />
              </div>
            ))}

            {error && (
              <div role="alert" className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button type="submit" disabled={submitting} className="w-full btn-primary disabled:opacity-60">
              {submitting ? 'Přesměrováváme na platbu…' : `Objednat a zaplatit ${course.priceLabel}`}
            </button>
            <p className="text-sm text-gray-600 text-center">
              Zaplatíte na zabezpečené stránce GoPay. Termín školení s vámi domluvíme po zaplacení.
            </p>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Order
