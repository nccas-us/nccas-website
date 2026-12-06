import { useLanguage } from '../i18n/LanguageContext';
import Section from '../components/ui/Section';
import { useRecapPage } from '../utils/useRecapPage';
import { RecapHero, RecapStats, RecapStories, RecapQuotes, RecapPhotos } from './RecapParts';
import styles from '../styles/EventRecap.module.css';

const SpringCarnivalRecap = () => {
  const { t } = useLanguage();
  const r = t.springCarnivalRecap;

  useRecapPage(r.pageTitle);

  return (
    <>
      <RecapHero r={r} />
      <RecapStats stats={r.stats} intro={r.intro} />
      <RecapStories title={r.stageTitle} items={r.stage} note={r.stageNote} />

      {/* Food */}
      <Section background="white">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.foodTitle}</h2>
          <p className={styles.paragraph}>{r.foodIntro}</p>
          <ul className={styles.bulletList}>
            {r.food.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <h3 className={styles.highlightTitle}>{r.boothsTitle}</h3>
          <p className={styles.paragraph}>{r.booths}</p>
        </div>
      </Section>

      <RecapStories title={r.gamesTitle} items={r.games} />
      <RecapQuotes title={r.quotesTitle} quotes={r.quotes} />
      <RecapPhotos title={r.photosTitle} galleryEventId="spring-carnival-2026" />

      {/* Volunteers + closing */}
      <Section background="white">
        <div className={styles.narrow}>
          <h2 className={styles.sectionTitle}>{r.volunteersTitle}</h2>
          <p className={styles.paragraph}>{r.volunteersIntro}</p>
          <ul className={styles.bulletList}>
            {r.volunteers.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          <p className={styles.paragraph}>{r.closing}</p>
          <p className={styles.motto}>{r.motto}</p>
          <div className={styles.actions}>
            <a href="#/past-events" className={styles.secondaryButton}>
              {r.backToEvents}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
};

export default SpringCarnivalRecap;
