import Layout from './components/layout/Layout';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Events from './components/sections/Events';
import Gallery from './components/sections/Gallery';
import ContactForm from './components/sections/ContactForm';

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Events />
      <Gallery />
      <ContactForm />
    </Layout>
  );
}

export default App;
