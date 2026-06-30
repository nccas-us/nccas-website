import { useLanguage } from '../../i18n/LanguageContext';
import Button from '../ui/Button';
import styles from '../../styles/Hero.module.css';

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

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
          <button type="button" onClick={() => scrollToSection('events')} className={styles.eventBanner}>
            <span className={styles.eventBannerLabel}>{t.hero.upcomingEvent}</span>
            <span className={styles.eventBannerTitle}>{t.hero.eventTitle}</span>
            <span className={styles.eventBannerInfo}>📅 {t.hero.eventDate} · 📍 {t.hero.eventLocation}</span>
          </button>

          <div className={styles.heroButtons}>
            <button type="button" onClick={() => scrollToSection('about')}>
              <Button variant="primary" size="large">
                {t.hero.learnMore}
              </Button>
            </button>
            <button type="button" onClick={() => scrollToSection('contact')}>
              <Button variant="outline" size="large">
                {t.hero.getInTouch}
              </Button>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
