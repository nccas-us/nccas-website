import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import { ORG_INFO } from '../../utils/constants';
import styles from '../../styles/About.module.css';

const About = () => {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <Section id="about" background="light" size="large">
      <div className={styles.aboutHeader}>
        <h2 className={styles.aboutTitle}>{a.title}</h2>
        <p className={styles.aboutDescription}>{a.description}</p>
        <p className={styles.einLine}>{a.einLabel}: {ORG_INFO.ein}</p>
      </div>

      <div className={styles.featuresGrid}>
        {a.features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </div>
        ))}
      </div>

      {/* History */}
      <div className={styles.contentBlock}>
        <h3 className={styles.blockTitle}>{a.historyTitle}</h3>
        <p className={styles.bodyText}>{a.historyIntro}</p>
        <ul className={styles.timeline}>
          {a.timeline.map((item, i) => (
            <li key={i} className={styles.timelineItem}>
              <span className={styles.timelineDate}>{item.date}</span>
              <span className={styles.timelineEvent}>{item.event}</span>
            </li>
          ))}
        </ul>
        <p className={styles.bodyText}>{a.historyAfter}</p>
        <ul className={styles.milestoneList}>
          {a.milestones.map((item, i) => (
            <li key={i} className={styles.milestoneItem}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Mission */}
      <div className={styles.contentBlock}>
        <h3 className={styles.blockTitle}>{a.missionTitle}</h3>
        <p className={styles.bodyText}>{a.missionText}</p>
      </div>

      {/* Bylaws */}
      <div className={styles.contentBlock}>
        <h3 className={styles.blockTitle}>{a.bylawsTitle}</h3>
        {a.bylawsText.map((para, i) => (
          <p key={i} className={styles.bodyText}>{para}</p>
        ))}
      </div>

      {/* Quote */}
      <blockquote className={styles.quoteBlock}>
        <h3 className={styles.blockTitle}>{a.quoteTitle}</h3>
        <p className={styles.quoteText}>"{a.quoteText}"</p>
        <cite className={styles.quoteAuthor}>{a.quoteAuthor}</cite>
      </blockquote>
    </Section>
  );
};

export default About;
