import { LanguageProvider } from './i18n/LanguageContext';
import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Leadership from './components/sections/Leadership';
import Events from './components/sections/Events';
import Gallery from './components/sections/Gallery';
import ContactForm from './components/sections/ContactForm';

function App() {
  return (
    <LanguageProvider>
      <Layout>
        <Hero />
        <About />
        <Leadership />
        <Events />
        <Gallery />
        <ContactForm />
      </Layout>
    </LanguageProvider>
  );
}

export default App;
