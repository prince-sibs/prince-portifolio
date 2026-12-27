import './css/App.css'
import Header from './components/Header.jsx'
import Main from './components/Main.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="portfolio-shell">
      <Header />
      <div className="portfolio-column">
        <Main />
        <Footer />
      </div>
    </div>
  )
}
