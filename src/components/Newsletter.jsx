import { useState } from 'react'
import Honeypot from './Honeypot'
import { submitForm } from '../submitForm'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const website = e.target.elements.website.value
    setStatus('sending')
    try {
      await submitForm('/api/newsletter', { email, website })
      setStatus('subscribed')
      setEmail('')
    } catch (error) {
      console.error(error)
      setStatus('error')
    }
  }

  return (
    <div>
      <p className="text-primary-100 mb-4">
        Přihlaste se k odběru našeho newsletteru pro novinky a tipy.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <Honeypot />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Váš email"
          required
          className="flex-1 min-w-0 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="bg-primary-600 hover:bg-primary-700 px-6 py-2 rounded-lg font-semibold transition-colors disabled:opacity-60"
        >
          Přihlásit
        </button>
      </form>
      {status === 'subscribed' && (
        <p role="status" className="mt-2 text-secondary-300">
          Poslali jsme vám email. Přihlášení dokončíte kliknutím na odkaz v něm.
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="mt-2 text-red-200">
          Přihlášení se nezdařilo. Zkuste to prosím později.
        </p>
      )}
    </div>
  )
}

export default Newsletter
