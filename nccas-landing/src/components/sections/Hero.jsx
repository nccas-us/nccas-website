import { Link } from 'react-scroll';
import { useLanguage } from '../../i18n/LanguageContext';
import { NEW_YEAR_GALA_2027_TICKETS_URL } from '../../utils/constants';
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
          <a
            href={NEW_YEAR_GALA_2027_TICKETS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.eventBanner}
          >
            <span className={styles.eventBannerLabel}>{t.hero.eventBannerLabel}</span>
            <span className={styles.eventBannerTitle}>{t.hero.eventTitle}</span>
            <span className={styles.eventBannerInfo}>📅 {t.hero.eventDate} · 📍 {t.hero.eventLocation}</span>
          </a>

          <div className={styles.heroButtons}>
            <Link to="about" smooth={true} duration={500} offset={-70} className={styles.heroBtn + ' ' + styles.heroBtnPrimary}>
              {t.hero.learnMore}
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-70} className={styles.heroBtn + ' ' + styles.heroBtnOutline}>
              {t.hero.getInTouch}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
