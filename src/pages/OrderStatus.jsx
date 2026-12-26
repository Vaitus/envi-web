import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

const waiting = {
  title: 'Čekáme na potvrzení platby',
  text: 'Platba se zpracovává, u bankovního převodu to může trvat déle. Neplaťte prosím znovu.',
}
const notPaid = {
  title: 'Platba neproběhla',
  text: 'Školení zatím není zaplacené. Objednávku můžete zopakovat.',
}
const refunded = { title: 'Platba byla vrácena', text: 'Peníze jsme poslali zpět na váš účet.' }

const messages = {
  loading: { title: 'Ověřujeme platbu', text: 'Chvilku prosím strpení.' },
  unknown: {
    title: 'Stav platby se nepodařilo ověřit',
    text: 'Pokud jste zaplatili, neplaťte prosím znovu. Zkuste tuto stránku za chvíli obnovit.',
  },
  PAID: { title: 'Děkujeme, zaplaceno', text: 'Brzy se vám ozveme a domluvíme termín školení.' },
  CREATED: waiting,
  PAYMENT_METHOD_CHOSEN: waiting,
  AUTHORIZED: waiting,
  CANCELED: notPaid,
  TIMEOUTED: notPaid,
  REFUNDED: refunded,
  PARTIALLY_REFUNDED: { title: 'Část platby byla vrácena', text: 'Peníze jsme poslali zpět na váš účet.' },
}

const CHECKS = 10
const CHECK_INTERVAL = 3000

function OrderStatus() {
  const id = useSearchParams()[0].get('id')
  const [state, setState] = useState('loading')

  useEffect(() => {
    let timer
    let cancelled = false

    const check = async (remaining) => {
      let next = 'unknown'
      try {
        const response = await fetch(`/api/orders?id=${encodeURIComponent(id ?? '')}`)
        if (response.ok) next = (await response.json()).state
      } catch {
        // Shown as unknown.
      }
      if (cancelled) return
      setState(next)
      if (messages[next] === waiting && remaining > 1) {
        timer = setTimeout(() => check(remaining - 1), CHECK_INTERVAL)
      }
    }
    check(CHECKS)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [id])

  const message = messages[state] ?? messages.unknown

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center" aria-live="polite">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">{message.title}</h1>
      <p className="text-gray-600 mb-8">{message.text}</p>
      <Link to="/skoleni" className="inline-block btn-primary">Zpět na školení</Link>
    </div>
  )
}

export default OrderStatus
