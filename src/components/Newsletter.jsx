import { useState } from 'react'

function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('subscribed')
    setEmail('')
    setTimeout(() => setStatus(''), 3000)
  }

  return (
    <div>
      <p className="text-primary-100 mb-4">
        Přihlaste se k odběru našeho newsletteru pro novinky a tipy.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Váš email"
          required
          className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
        />
        <button
          type="submit"
          className="bg-primary-600 hover:bg-primary-700 px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          Přihlásit
        </button>
      </form>
      {status === 'subscribed' && (
        <p className="mt-2 text-secondary-300">Děkujeme za přihlášení!</p>
      )}
    </div>
  )
}

export default Newsletter
