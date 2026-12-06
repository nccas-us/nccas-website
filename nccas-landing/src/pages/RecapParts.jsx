// Building blocks shared by the event recap pages (see PickleballRecap.jsx, SpringCarnivalRecap.jsx)
import { useLanguage } from '../i18n/LanguageContext';
import Section from '../components/ui/Section';
import { getGalleryEvent } from '../assets/data/galleryImages';
import styles from '../styles/EventRecap.module.css';

export const RecapHero = ({ r }) => (
  <section className={styles.hero}>
    <div className="container">
      <a href="#/past-events" className={styles.backLink}>{r.backToEvents}</a>
      <div className={styles.badge}>{r.badge}</div>
      <h1 className={styles.title}>{r.title}</h1>
      <p className={styles.subtitle}>{r.subtitle}</p>
      <ul className={styles.metaList}>
        <li>📅 {r.date}</li>
        <li>📍 {r.location}</li>
        <li>🤝 {r.hosts}</li>
      </ul>
    </div>
  </section>
);

export const RecapStats = ({ stats, intro }) => (
  <Section background="white">
    <div className={styles.narrow}>
      <ul className={styles.statsGrid}>
        {stats.map((stat) => (
          <li key={stat.label} className={styles.statCard}>
            <span className={styles.statValue}>{stat.value}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </li>
        ))}
      </ul>
      <p className={styles.paragraph}>{intro}</p>
    </div>
  </Section>
);

export const RecapStories = ({ title, items, note, background = 'light' }) => (
  <Section background={background}>
    <div className={styles.narrow}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {items.map((item) => (
        <article key={item.title} className={styles.highlight}>
          <h3 className={styles.highlightTitle}>{item.title}</h3>
          <p className={styles.paragraph}>{item.text}</p>
        </article>
      ))}
      {note && <p className={styles.note}>{note}</p>}
    </div>
  </Section>
);

export const RecapQuotes = ({ title, quotes, background = 'white' }) => (
  <Section background={background}>
    <div className={styles.narrow}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {quotes.map((quote) => (
        <figure key={quote.text} className={styles.quote}>
          <blockquote>{quote.text}</blockquote>
          <figcaption>— {quote.author}</figcaption>
        </figure>
      ))}
    </div>
  </Section>
);

export const RecapPhotos = ({ title, galleryEventId }) => {
  const { language } = useLanguage();

  return (
    <Section background="light">
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.photoGrid}>
        {getGalleryEvent(galleryEventId).images.map((image) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.caption[language]}
            className={styles.photo}
            loading="lazy"
          />
        ))}
      </div>
    </Section>
  );
};
