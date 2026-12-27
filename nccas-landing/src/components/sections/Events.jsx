import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import styles from '../../styles/Events.module.css';
import pickleballFlyer from '../../assets/images/pickleball-2026-flyer.webp';
import {
  NEW_YEAR_GALA_2026_PATH,
  NEW_YEAR_GALA_2027_TICKETS_URL,
  PICKLEBALL_2026_PATH,
  SPRING_CARNIVAL_2026_PATH,
} from '../../utils/constants';
import newYearGalaFlyer from '../../assets/images/new-year-gala-2027-flyer.webp';
import newYearGala2026Photo from '../../assets/images/gallery/new-year-gala-2026-1.webp';
import carnival2026Flyer from '../../assets/images/spring-carnival-2026-flyer.webp';

const Events = () => {
  const { t } = useLanguage();
  const pb = t.events.pickleball;
  const gala = t.events.newYearGala;
  const gala2026 = t.events.newYearGala2026;

  return (
    <Section id="events" background="light" size="large">
      <div className={styles.header}>
        <h2 className={styles.title}>{t.events.title}</h2>
        <p className={styles.subtitle}>{t.events.subtitle}</p>
      </div>

      {/* Upcoming Events */}
      <div className={styles.sectionGroup} id="upcoming-events">
        <h3 className={styles.sectionTitle}>{t.events.upcomingTitle}</h3>

        <article className={styles.eventCard} id="new-year-gala-2027">
          <div className={styles.flyerWrapper}>
            <img
              src={newYearGalaFlyer}
              alt={gala.flyerAlt}
              className={styles.flyer}
              loading="lazy"
              width={683}
              height={1024}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.badge}>{gala.badge}</div>
            <p className={styles.eventSubtitle}>{gala.eventTitle}</p>

            <ul className={styles.metaList}>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📅</span>
                <span><strong>{gala.date}</strong> · {gala.time}</span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📍</span>
                <span><strong>{gala.location}</strong></span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>🎫</span>
                <span><strong>{gala.prices}</strong> {gala.feesNote}</span>
              </li>
            </ul>

            <div className={styles.description}>
              <p>{gala.description}</p>
            </div>

            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>{gala.highlightsTitle}</h4>
              <ul className={styles.highlightsList}>
                {gala.highlights.map((item, i) => (
                  <li key={i} className={styles.highlightItem}>
                    <span className={styles.checkmark}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href={NEW_YEAR_GALA_2027_TICKETS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.recapButton}
              >
                {gala.ticketsButton}
              </a>
            </div>

            <div className={styles.documents}>
              <a
                href={gala.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.documentLink}
              >
                📰 {gala.articleLabel}
              </a>
            </div>
          </div>
        </article>
      </div>

      {/* Past Events */}
      <div className={styles.sectionGroup} id="past-events">
        <h3 className={styles.sectionTitle}>{t.events.pastTitle}</h3>

        <article className={styles.eventCard}>
          <div className={styles.flyerWrapper}>
            <img
              src={pickleballFlyer}
              alt={pb.flyerAlt}
              className={styles.flyer}
              loading="lazy"
              width={1024}
              height={1536}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.badge}>{pb.badge}</div>
            <p className={styles.eventSubtitle}>{pb.eventTitle}</p>

            <ul className={styles.metaList}>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📅</span>
                <span><strong>{pb.date}</strong></span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📍</span>
                <span><strong>{pb.location}</strong></span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>🤝</span>
                <span>{pb.coHosts}</span>
              </li>
            </ul>

            <div className={styles.description}>
              <p>{pb.description}</p>
            </div>

            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>{pb.highlightsTitle}</h4>
              <ul className={styles.highlightsList}>
                {pb.highlights.map((item, i) => (
                  <li key={i} className={styles.highlightItem}>
                    <span className={styles.checkmark}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>{pb.resultsTitle}</h4>
              <ul className={styles.highlightsList}>
                {pb.results.map((item, i) => (
                  <li key={i} className={styles.highlightItem}>
                    {item}
                  </li>
                ))}
              </ul>
              <a href={`#${PICKLEBALL_2026_PATH}`} className={styles.recapButton}>
                {pb.recapButton}
              </a>
            </div>

            <div className={styles.documents}>
              <h4 className={styles.highlightsTitle}>{pb.documentsTitle}</h4>
              <ul className={styles.documentsList}>
                {pb.documents.map((doc, i) => (
                  <li key={i}>
                    <a
                      href={`/documents/pickball2026/${encodeURIComponent(doc.file)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.documentLink}
                    >
                      📄 {doc.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.documents}>
              <h4 className={styles.highlightsTitle}>{pb.reportTitle}</h4>
              <a
                href={pb.reportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.documentLink}
              >
                📰 {pb.reportLabel}
              </a>
            </div>
          </div>
        </article>

        <article className={styles.eventCard}>
          <div className={styles.flyerWrapper}>
            <img
              src={carnival2026Flyer}
              alt={t.events.flyerAlt}
              className={styles.flyer}
              loading="lazy"
              width={1200}
              height={1600}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.badge}>{t.events.badge}</div>
            <p className={styles.eventSubtitle}>{t.events.eventSubtitle}</p>

            <ul className={styles.metaList}>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📅</span>
                <span><strong>{t.events.date}</strong> · {t.events.time}</span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📍</span>
                <span><strong>{t.events.location}</strong></span>
              </li>
            </ul>

            <div className={styles.description}>
              <p>{t.events.description1}</p>
              <p>
                {t.events.description2Start}
                <strong>{t.events.description2Org}</strong>
                {t.events.description2Mid}
                <strong>{t.events.description2Event}</strong>
                {t.events.description2End}
              </p>
            </div>

            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>{t.events.highlightsTitle}</h4>
              <ul className={styles.highlightsList}>
                {t.events.highlights.map((item, i) => (
                  <li key={i} className={styles.highlightItem}>
                    <span className={styles.checkmark}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href={`#${SPRING_CARNIVAL_2026_PATH}`} className={styles.recapButton}>
                {t.events.recapButton}
              </a>
            </div>
          </div>
        </article>

        <article className={styles.eventCard}>
          <div className={styles.flyerWrapper}>
            <img
              src={newYearGala2026Photo}
              alt={gala2026.photoAlt}
              className={styles.flyer}
              loading="lazy"
              width={1024}
              height={596}
            />
          </div>

          <div className={styles.details}>
            <div className={styles.badge}>{gala2026.badge}</div>
            <p className={styles.eventSubtitle}>{gala2026.eventTitle}</p>

            <ul className={styles.metaList}>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📅</span>
                <span><strong>{gala2026.date}</strong></span>
              </li>
              <li className={styles.metaItem}>
                <span className={styles.metaIcon}>📍</span>
                <span><strong>{gala2026.location}</strong></span>
              </li>
            </ul>

            <div className={styles.description}>
              <p>{gala2026.description}</p>
            </div>

            <div className={styles.highlights}>
              <h4 className={styles.highlightsTitle}>{gala2026.highlightsTitle}</h4>
              <ul className={styles.highlightsList}>
                {gala2026.highlights.map((item, i) => (
                  <li key={i} className={styles.highlightItem}>
                    <span className={styles.checkmark}>✦</span>
                    {item}
                  </li>
                ))}
              </ul>
              <a href={`#${NEW_YEAR_GALA_2026_PATH}`} className={styles.recapButton}>
                {t.events.recapButton}
              </a>
            </div>
          </div>
        </article>
      </div>
    </Section>
  );
};

export default Events;
