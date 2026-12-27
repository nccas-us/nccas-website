import { useLanguage } from '../i18n/LanguageContext';
import Section from '../components/ui/Section';
import { useRecapPage } from '../utils/useRecapPage';
import { RecapHero, RecapStats, RecapStories, RecapQuotes, RecapPhotos } from './RecapParts';
import styles from '../styles/EventRecap.module.css';

const NewYearGala2026Recap = () => {
  const { t } = useLanguage();
  const r = t.newYearGala2026Recap;

  useRecapPage(r.pageTitle);

  return (
    <>
      <RecapHero r={r} />
      <RecapStats stats={r.stats} intro={r.intro} />
      <RecapStories title={r.challengesTitle} items={r.challenges} />
      <RecapStories title={r.stageTitle} items={r.stage} note={r.stageNote} background="white" />
      <RecapStories title={r.villageTitle} items={r.village} />
      <RecapQuotes title={r.quotesTitle} quotes={r.quotes} />
      <RecapPhotos title={r.photosTitle} galleryEventId="new-year-gala-2026" />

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
              href={r.articleUrl}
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

export default NewYearGala2026Recap;
