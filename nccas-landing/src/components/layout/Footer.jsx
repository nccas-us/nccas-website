import { useLanguage } from '../../i18n/LanguageContext';
import { ORG_INFO } from '../../utils/constants';
import HashLink from '../ui/HashLink';
import styles from '../../styles/Footer.module.css';

const QUICK_LINKS = ['about', 'leadership', 'events', 'gallery', 'sponsors'];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        <div className={styles.footerGrid}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerHeading}>{ORG_INFO.abbreviation}</h3>
            <p className={styles.footerText}>{t.footer.mission}</p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>{t.footer.quickLinks}</h4>
            <ul className={styles.contactList}>
              {QUICK_LINKS.map((id) => (
                <li key={id}>
                  <HashLink to={`/${id}`} className={styles.footerLink}>{t.nav[id]}</HashLink>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>{t.footer.contact}</h4>
            <ul className={styles.contactList}>
              <li>
                <a href={`mailto:${ORG_INFO.email}`} className={styles.footerLink}>
                  {ORG_INFO.email}
                </a>
              </li>
              <li className={styles.footerText}>{ORG_INFO.address}</li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>{t.footer.organization}</h4>
            <p className={styles.footerText}>{ORG_INFO.name}</p>
            <p className={styles.footerText}>{ORG_INFO.nameChinese}</p>
            <p className={styles.footerText} style={{ marginTop: '1rem' }}>
              {t.footer.nonprofit}
            </p>
            <p className={styles.footerText}>EIN: {ORG_INFO.ein}</p>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>&copy; {currentYear} {ORG_INFO.abbreviation}. {t.footer.allRightsReserved}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
