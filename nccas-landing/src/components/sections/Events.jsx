import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import styles from '../../styles/Events.module.css';
import carnival2026Flyer from '../../assets/images/carniva 2026 flyer.jpg';

const Events = () => {
  const { t } = useLanguage();

  return (
    <Section id="events" background="light" size="large">
      <div className={styles.header}>
        <h2 className={styles.title}>{t.events.title}</h2>
        <p className={styles.subtitle}>{t.events.subtitle}</p>
      </div>

      <article className={styles.eventCard}>
        {/* Flyer */}
        <div className={styles.flyerWrapper}>
          <img
            src={carnival2026Flyer}
            alt={t.events.flyerAlt}
            className={styles.flyer}
            loading="lazy"
          />
        </div>

        {/* Details */}
        <div className={styles.details}>
          <div className={styles.badge}>{t.events.badge}</div>
          <a href="https://tinyurl.com/2026-spring-carnival" target="_blank" rel="noopener noreferrer" className={styles.ticketLink}>
            {t.events.purchaseTickets}
          </a>

          <p className={styles.eventSubtitle}>{t.events.eventSubtitle}</p>

          {/* Date / Location */}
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

          {/* Description */}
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

          {/* Highlights */}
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
          </div>

          {/* CTA */}
          <p className={styles.cta}>
            {t.events.cta}<strong>{t.events.ctaBold}</strong>
          </p>
          <p className={styles.cta}>
            <a href="https://tinyurl.com/2026-spring-carnival" target="_blank" rel="noopener noreferrer" className={styles.ticketLink}>
              {t.events.purchaseTickets}
            </a>
          </p>
        </div>
      </article>
    </Section>
  );
};

export default Events;
