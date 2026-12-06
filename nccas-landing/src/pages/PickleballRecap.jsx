import { useLanguage } from '../i18n/LanguageContext';
import Section from '../components/ui/Section';
import { useRecapPage } from '../utils/useRecapPage';
import { RecapHero, RecapStats, RecapStories, RecapQuotes, RecapPhotos } from './RecapParts';
import styles from '../styles/EventRecap.module.css';

const PickleballRecap = () => {
  const { t } = useLanguage();
  const r = t.pickleballRecap;

  useRecapPage(r.pageTitle);

  return (
    <>
      <RecapHero r={r} />
      <RecapStats stats={r.stats} intro={r.intro} />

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

      <RecapStories title={r.highlightsTitle} items={r.highlights} />
      <RecapQuotes title={r.quotesTitle} quotes={r.quotes} />
      <RecapPhotos title={r.photosTitle} galleryEventId="pickleball-2026" />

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
