import './App.css';
import Episodes from './components/Episodes';
import Header from './components/header/Header';
import Banner from './components/Banner';
import About from './components/About';
import Reviews from './components/Reviews';
import Footer from './components/header/footer/Footer';

export default function App() {
  return (
    <div className="container">
      <Header />
      <Banner />
      <main>
        <Episodes />
        <About />
        <Reviews />
      </main>
      <Footer />
    </div>
  )
}
