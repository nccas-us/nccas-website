import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import Section from '../components/ui/Section';
import { getGalleryEvent } from '../assets/data/galleryImages';
import styles from '../styles/PickleballRecap.module.css';

const PickleballRecap = () => {
  const { t, language } = useLanguage();
  const r = t.pickleballRecap;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = r.pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [r.pageTitle]);

  return (
    <>
      {/* Header band */}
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

      {/* Key numbers + intro */}
      <Section background="white">
        <div className={styles.narrow}>
          <ul className={styles.statsGrid}>
            {r.stats.map((stat) => (
              <li key={stat.label} className={styles.statCard}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </li>
            ))}
          </ul>
          <p className={styles.paragraph}>{r.intro}</p>
        </div>
      </Section>

      {/* Results */}
      <Section background="light">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.resultsTitle}</h2>
          <ul className={styles.podium}>
            {r.podium.map((entry) => (
              <li key={entry.place} className={styles.podiumCard}>
                <span className={styles.podiumMedal}>{entry.medal}</span>
                <span className={styles.podiumPlace}>{entry.place}</span>
                <span className={styles.podiumTeam}>{entry.team}</span>
              </li>
            ))}
          </ul>
          <ul className={styles.awardList}>
            {r.awards.map((award) => (
              <li key={award.title} className={styles.awardItem}>
                <span className={styles.awardTitle}>🏅 {award.title}</span>
                <span>{award.winners}</span>
              </li>
            ))}
          </ul>
          <p className={styles.note}>{r.resultsNote}</p>
        </div>
      </Section>

      {/* Format */}
      <Section background="white">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.formatTitle}</h2>
          <ul className={styles.bulletList}>
            {r.format.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <div className={styles.groupGrid}>
            {r.groups.map((group) => (
              <div key={group.name} className={styles.groupCard}>
                <h3 className={styles.groupName}>{group.name}</h3>
                <p>{group.teams}</p>
              </div>
            ))}
            <div className={styles.groupCard}>
              <h3 className={styles.groupName}>{r.quarterfinalistsTitle}</h3>
              <p>{r.quarterfinalists}</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Highlights */}
      <Section background="light">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.highlightsTitle}</h2>
          {r.highlights.map((item) => (
            <article key={item.title} className={styles.highlight}>
              <h3 className={styles.highlightTitle}>{item.title}</h3>
              <p className={styles.paragraph}>{item.text}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Quotes */}
      <Section background="white">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.quotesTitle}</h2>
          {r.quotes.map((quote) => (
            <figure key={quote.author} className={styles.quote}>
              <blockquote>{quote.text}</blockquote>
              <figcaption>— {quote.author}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Photos */}
      <Section background="light">
        <h2 className={styles.sectionTitle}>{r.photosTitle}</h2>
        <div className={styles.photoGrid}>
          {getGalleryEvent('pickleball-2026').images.map((image) => (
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

      {/* Thanks + closing */}
      <Section background="white">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.thanksTitle}</h2>
          <p className={styles.paragraph}>{r.thanksIntro}</p>
          <ul className={styles.bulletList}>
            {r.thanks.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className={styles.paragraph}>{r.closing}</p>
          <p className={styles.motto}>{r.motto}</p>
          <div className={styles.actions}>
            <a
              href={t.events.pickleball.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              📰 {r.fullArticle}
            </a>
            <a href="#/past-events" className={styles.secondaryButton}>
              {r.backToEvents}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
};

export default PickleballRecap;
