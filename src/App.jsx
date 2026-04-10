import Ticker from './components/Ticker';
import Hero from './components/Hero';
import About from './components/About';
import Program from './components/Program';
import Speakers from './components/Speakers';
import Gallery from './components/Gallery';
import FAQ from './components/FAQ';
import Registration from './components/Registration';

function App() {
  return (
    <>
      <Ticker />
      <Hero />
      <About />
      <Program />
      <Speakers />
      <Gallery />
      <FAQ />
      <Registration />
      <footer className="footer">
        <p>
          © 2026 <span className="footer__accent">Mata ki Chowki</span> · In loving memory of Sh. Hari Krishna Bhansali · Jai Mata Di
        </p>
      </footer>
    </>
  );
}

export default App;
