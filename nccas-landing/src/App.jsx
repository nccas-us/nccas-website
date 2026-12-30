import { useEffect } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { useLanguage } from './i18n/useLanguage';
import { useHashRoute } from './utils/useHashRoute';
import { useRecapPage } from './utils/useRecapPage';
import { scrollToId } from './utils/scroll';
import {
  NEW_YEAR_GALA_2026_PATH,
  PICKLEBALL_2026_PATH,
  SPRING_CARNIVAL_2026_PATH,
  UPCOMING_EVENTS,
} from './utils/constants';
import Layout from './components/layout/Layout';
import About from './components/sections/About';
import Leadership from './components/sections/Leadership';
import Events from './components/sections/Events';
import Gallery from './components/sections/Gallery';
import Home from './pages/Home';
import PickleballRecap from './pages/PickleballRecap';
import SpringCarnivalRecap from './pages/SpringCarnivalRecap';
import NewYearGala2026Recap from './pages/NewYearGala2026Recap';

// Pages showing one full section; the key is also its nav id
const SECTION_PAGES = {
  about: About,
  leadership: Leadership,
  events: Events,
  gallery: Gallery,
};

const RECAP_PAGES = {
  [PICKLEBALL_2026_PATH]: PickleballRecap,
  [SPRING_CARNIVAL_2026_PATH]: SpringCarnivalRecap,
  [NEW_YEAR_GALA_2026_PATH]: NewYearGala2026Recap,
};

// Anchors inside the events page, e.g. "#/past-events"
const EVENT_ANCHORS = ['upcoming-events', 'past-events', ...UPCOMING_EVENTS.map((event) => event.id)];

const SectionPage = ({ id }) => {
  const { t } = useLanguage();
  const Content = SECTION_PAGES[id];

  useRecapPage(`${t.nav[id]} — NCCAS`);

  return <Content />;
};

// Any other path is the home page; "#/sponsors" and "#/contact" are anchors on it
const getPage = (path) => {
  const id = path.slice(1);
  const Recap = RECAP_PAGES[path];

  if (Recap) return { navId: 'events', page: <Recap /> };
  if (EVENT_ANCHORS.includes(id)) return { navId: 'events', page: <SectionPage key="events" id="events" /> };
  if (Object.hasOwn(SECTION_PAGES, id)) return { navId: id, page: <SectionPage key={id} id={id} /> };
  return { navId: 'home', page: <Home /> };
};

function App() {
  const path = useHashRoute();
  const { navId, page } = getPage(path);

  useEffect(() => {
    scrollToId(path.slice(1));
  }, [path]);

  return (
    <LanguageProvider>
      <Layout activeNavId={navId}>{page}</Layout>
    </LanguageProvider>
  );
}

export default App;
