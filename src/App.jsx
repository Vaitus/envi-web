import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Lectures from './pages/Lectures'
import Contact from './pages/Contact'
import NewsletterConfirmed from './pages/NewsletterConfirmed'
import Order from './pages/Order'
import OrderStatus from './pages/OrderStatus'

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/o-nas" element={<About />} />
            <Route path="/skoleni" element={<Lectures />} />
            <Route path="/kontakt" element={<Contact />} />
            <Route path="/newsletter-potvrzen" element={<NewsletterConfirmed />} />
            <Route path="/objednavka/stav" element={<OrderStatus />} />
            <Route path="/objednavka/:slug" element={<Order />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
