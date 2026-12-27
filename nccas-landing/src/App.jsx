import { useEffect } from 'react';
import { scroller } from 'react-scroll';
import { LanguageProvider } from './i18n/LanguageContext';
import { useHashRoute } from './utils/useHashRoute';
import { NEW_YEAR_GALA_2026_PATH, PICKLEBALL_2026_PATH, SPRING_CARNIVAL_2026_PATH } from './utils/constants';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Leadership from './components/sections/Leadership';
import Events from './components/sections/Events';
import Gallery from './components/sections/Gallery';
import ContactForm from './components/sections/ContactForm';
import PickleballRecap from './pages/PickleballRecap';
import SpringCarnivalRecap from './pages/SpringCarnivalRecap';
import NewYearGala2026Recap from './pages/NewYearGala2026Recap';

const PAGES = {
  [PICKLEBALL_2026_PATH]: PickleballRecap,
  [SPRING_CARNIVAL_2026_PATH]: SpringCarnivalRecap,
  [NEW_YEAR_GALA_2026_PATH]: NewYearGala2026Recap,
};

// Home page; `section` comes from "#/<section-id>" links used when navigating back from a sub-page
const Home = ({ section }) => {
  useEffect(() => {
    if (section && document.getElementById(section)) {
      scroller.scrollTo(section, { duration: 0, offset: -80 });
    } else {
      window.scrollTo(0, 0);
    }
  }, [section]);

  return (
    <>
      <Hero />
      <About />
      <Leadership />
      <Events />
      <Gallery />
      <ContactForm />
    </>
  );
};

function App() {
  const path = useHashRoute();
  const Page = PAGES[path];

  return (
    <LanguageProvider>
      <Layout isHome={!Page}>
        {Page ? <Page /> : <Home section={path.slice(1)} />}
      </Layout>
    </LanguageProvider>
  );
}

export default App;
