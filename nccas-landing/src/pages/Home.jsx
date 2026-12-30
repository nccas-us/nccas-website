import { useLanguage } from '../i18n/LanguageContext';
import { useRecapPage } from '../utils/useRecapPage';
import { getGalleryEvent } from '../assets/data/galleryImages';
import {
  mailtoLink,
  NEW_YEAR_GALA_2027_TICKETS_URL,
  ORG_INFO,
  PICKLEBALL_2026_PATH,
} from '../utils/constants';
import Hero from '../components/sections/Hero';
import Sponsors from '../components/sections/Sponsors';
import HashLink from '../components/ui/HashLink';
import lookingBackPhoto from '../assets/images/gallery/pickleball-2026-1.webp';
import styles from '../styles/Home.module.css';

// Gallery photos shown under Highlights: [gallery event id, image id]
const HIGHLIGHTS = [
  ['new-year-gala-2026', 2],
  ['spring-carnival-2026', 1],
  ['pickleball-2026', 2],
  ['new-year-gala-2026', 5],
  ['spring-carnival-2026', 5],
  ['pickleball-2026', 6],
  ['new-year-gala-2026', 7],
  ['spring-carnival-2026', 8],
  ['pickleball-2026', 8],
].map(([eventId, imageId]) => ({
  key: `${eventId}-${imageId}`,
  ...getGalleryEvent(eventId).images.find((image) => image.id === imageId),
}));

const Home = () => {
  const { t, language } = useLanguage();
  const h = t.home;

  useRecapPage(h.pageTitle);

  const involvedLinks = {
    attend: { href: NEW_YEAR_GALA_2027_TICKETS_URL, target: '_blank', rel: 'noopener noreferrer' },
    join: { href: mailtoLink(h.joinSubject) },
    sponsor: { href: mailtoLink(h.sponsorSubject) },
  };

  return (
    <>
      <Hero />

      <Sponsors />

      {/* Looking back */}
      <section className={styles.section}>
        <div className="container">
          <p className={styles.eyebrow}>{h.lookingBack.eyebrow}</p>
          <h2 className={styles.title}>{h.lookingBack.title}</h2>
          <p className={styles.description}>{h.lookingBack.description}</p>
          <figure className={styles.featurePhoto}>
            <img src={lookingBackPhoto} alt={h.lookingBack.caption} width={1600} height={913} loading="lazy" />
            <figcaption>
              <span>{h.lookingBack.caption}</span>
              <span className={styles.featureDate}>{h.lookingBack.date}</span>
            </figcaption>
          </figure>
          <div className={styles.actions}>
            <HashLink to={PICKLEBALL_2026_PATH} className={styles.button}>{h.lookingBack.button}</HashLink>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className={styles.section}>
        <div className="container">
          <p className={styles.eyebrow}>{h.highlights.eyebrow}</p>
          <h2 className={styles.title}>{h.highlights.title}</h2>
          <p className={styles.description}>{h.highlights.description}</p>
          <ul className={styles.photoGrid}>
            {HIGHLIGHTS.map((image) => (
              <li key={image.key} className={styles.photoCard}>
                <img src={image.src} alt="" loading="lazy" />
                <p>{image.caption[language]}</p>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <HashLink to="/gallery" className={styles.button}>{h.highlights.button}</HashLink>
          </div>
        </div>
      </section>

      {/* About */}
      <section className={`${styles.section} ${styles.light}`}>
        <div className="container">
          <h2 className={styles.title}>{t.about.title}</h2>
          <div className={styles.aboutCard}>
            <p>{t.about.description}</p>
            <p>{h.about.text}</p>
          </div>
          <div className={styles.actions}>
            <HashLink to="/about" className={styles.button}>{h.about.button}</HashLink>
            <HashLink to="/leadership" className={styles.buttonOutline}>{h.about.leadershipButton}</HashLink>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.title}>{h.involved.title}</h2>
          <ul className={styles.cardGrid}>
            {h.involved.cards.map((card) => (
              <li key={card.id} className={styles.card}>
                <span className={styles.cardIcon} aria-hidden="true">{card.icon}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <a {...involvedLinks[card.id]} className={styles.button}>{card.button}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className={styles.contact}>
        <div className="container">
          <h2 className={styles.title}>{t.contact.title}</h2>
          <p className={styles.description}>{t.contact.description}</p>
          <a href={`mailto:${ORG_INFO.email}`} className={styles.contactButton}>{t.contact.button}</a>
          <p className={styles.contactDetails}>
            {ORG_INFO.email}
            <br />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ORG_INFO.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {ORG_INFO.address}
            </a>
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;
