import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import styles from '../../styles/About.module.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <Section id="about" background="light" size="large">
      <div className={styles.aboutHeader}>
        <h2 className={styles.aboutTitle}>{t.about.title}</h2>
        <p className={styles.aboutDescription}>{t.about.description}</p>
      </div>

      <div className={styles.featuresGrid}>
        {t.about.features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default About;
