
import Header from './components/Header'
import Products from './components/Products'
import Footer from './components/Footer'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="app-bg-container">
      <Header />
      <div className='content-container'>
      <section className='text-section'>
        <h1 className='heading'>DISCOVER OUR PRODUCTS</h1>
        <p className='description'>Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
      </section>
      </div>
      <Products/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
