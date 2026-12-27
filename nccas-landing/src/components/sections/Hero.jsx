import { useLanguage } from '../../i18n/LanguageContext';
import {
  mailtoLink,
  NEW_YEAR_GALA_2026_PATH,
  NEW_YEAR_GALA_2027,
  NEW_YEAR_GALA_2027_TICKETS_URL,
} from '../../utils/constants';
import HashLink from '../ui/HashLink';
import Countdown from './Countdown';
import galaPoster from '../../assets/images/new-year-gala-2027-flyer.webp';
import styles from '../../styles/Hero.module.css';

const Hero = () => {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroContent}>
          <p className={styles.pill}>{h.pill}</p>
          <h1 className={styles.heroTitle}>{h.orgName}</h1>
          <p className={styles.heroSubtitle}>{h.orgNameChinese}</p>
          <p className={styles.heroTagline}>{h.tagline}</p>

          <div className={styles.eventInfo}>
            <p className={styles.eventName}>{h.eventTitle}</p>
            <p>{h.eventDate} · {h.eventTime}</p>
            <p>{h.eventLocation}</p>
          </div>

          <div className={styles.heroButtons}>
            <a
              href={NEW_YEAR_GALA_2027_TICKETS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.heroBtn} ${styles.heroBtnPrimary}`}
            >
              {h.ticketsButton}
            </a>
            <a href={mailtoLink(t.home.sponsorSubject)} className={`${styles.heroBtn} ${styles.heroBtnOutline}`}>
              {h.sponsorButton}
            </a>
            <HashLink to={NEW_YEAR_GALA_2026_PATH} className={styles.heroLink}>
              {h.lastGalaLink}
            </HashLink>
          </div>
        </div>

        <div className={styles.eventCard}>
          <HashLink to="/new-year-gala-2027" className={styles.poster}>
            <img src={galaPoster} alt={t.events.newYearGala.flyerAlt} width={683} height={1024} />
            <span className={styles.posterCaption}>
              <span className={styles.posterLabel}>{h.cardLabel}</span>
              <span className={styles.posterTitle}>{h.cardTitle}</span>
            </span>
          </HashLink>
          <div className={styles.cardBody}>
            <p className={styles.cardMeta}>{h.cardMeta}</p>
            <Countdown start={NEW_YEAR_GALA_2027.start} end={NEW_YEAR_GALA_2027.end} labels={h.countdown} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
