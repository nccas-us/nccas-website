import { useLanguage } from '../../i18n/LanguageContext';
import { mailtoLink } from '../../utils/constants';
import { sponsorLevels } from '../../assets/data/sponsors';
import styles from '../../styles/Sponsors.module.css';

const Sponsor = ({ sponsor, language }) => {
  const name = sponsor.name[language];
  const content = (
    <>
      {sponsor.logo && <img src={sponsor.logo} alt="" className={styles.logo} loading="lazy" />}
      <span>{name}</span>
    </>
  );

  return sponsor.url ? (
    <a href={sponsor.url} target="_blank" rel="noopener noreferrer" className={styles.sponsor}>
      {content}
    </a>
  ) : (
    <div className={styles.sponsor}>{content}</div>
  );
};

const Sponsors = () => {
  const { t, language } = useLanguage();
  const s = t.sponsors;
  const levels = sponsorLevels.filter((level) => level.sponsors.length > 0);

  return (
    <section id="sponsors" className={styles.section}>
      <div className="container">
        <div className={styles.panel}>
          <h2 className={styles.title}>{s.title}</h2>
          <p className={styles.description}>{s.description}</p>

          <div className={styles.levels}>
            {levels.map((level) => (
              <div key={level.id} className={styles.level}>
                <h3 className={styles.levelTitle}>
                  <span aria-hidden="true">{level.icon}</span> {s.levels[level.id]}
                </h3>
                <ul className={styles.sponsorList}>
                  {level.sponsors.map((sponsor) => (
                    <li key={sponsor.name.en}>
                      <Sponsor sponsor={sponsor} language={language} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <a href={mailtoLink(t.home.sponsorSubject)} className={styles.button}>
            {s.button}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Sponsors;
