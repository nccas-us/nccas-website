import { Link } from 'react-scroll';
import { ORG_INFO } from '../../utils/constants';
import Button from '../ui/Button';
import styles from '../../styles/Hero.module.css';

const Hero = () => {
  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            {ORG_INFO.name}
          </h1>
          <p className={styles.heroSubtitle}>
            {ORG_INFO.nameChinese}
          </p>
          <p className={styles.heroTagline}>
            {ORG_INFO.tagline}
          </p>
          <Link to="events" smooth={true} duration={500} offset={-80} className={styles.eventBanner}>
            <span className={styles.eventBannerLabel}>🌸 Upcoming Event</span>
            <span className={styles.eventBannerTitle}>NCCAS 2026 Spring Carnival Grand Opening</span>
            <span className={styles.eventBannerArrow}>→</span>
          </Link>

          <div className={styles.heroButtons}>
            <Link to="about" smooth={true} duration={500} offset={-80}>
              <Button variant="primary" size="large">
                Learn More
              </Button>
            </Link>
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              <Button variant="outline" size="large">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
