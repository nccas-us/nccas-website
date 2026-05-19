import { Link } from 'react-scroll';
import { useLanguage } from '../../i18n/LanguageContext';
import Button from '../ui/Button';
import styles from '../../styles/Hero.module.css';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {t.hero.orgName}
          </h1>
          <p className={styles.heroSubtitle}>
            {t.hero.orgNameChinese}
          </p>
          <p className={styles.heroTagline}>
            {t.hero.tagline}
          </p>
          <div className={styles.eventBanner}>
            <Link to="events" smooth={true} duration={500} offset={-80} className={styles.eventBannerTop}>
              <span className={styles.eventBannerLabel}>{t.hero.upcomingEvent}</span>
              <span className={styles.eventBannerTitle}>{t.hero.eventTitle}</span>
              <span className={styles.eventBannerInfo}>📅 {t.hero.eventDate} · 📍 {t.hero.eventLocation}</span>
            </Link>
            <a href="https://tinyurl.com/2026-spring-carnival" target="_blank" rel="noopener noreferrer" className={styles.ticketLink} onClick={(e) => e.stopPropagation()}>
              {t.events.purchaseTickets}
            </a>
          </div>

          <div className={styles.heroButtons}>
            <Link to="about" smooth={true} duration={500} offset={-80}>
              <Button variant="primary" size="large">
                {t.hero.learnMore}
              </Button>
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              <Button variant="outline" size="large">
                {t.hero.getInTouch}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
