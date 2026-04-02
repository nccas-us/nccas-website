import { ORG_INFO } from '../../utils/constants';
import styles from '../../styles/Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        {/* Main Footer Content */}
        <div className={styles.footerGrid}>
          {/* About Section */}
          <div className={styles.footerSection}>
            <h3 className={styles.footerHeading}>{ORG_INFO.abbreviation}</h3>
            <p className={styles.footerText}>{ORG_INFO.mission}</p>
          </div>

          {/* Contact Section */}
          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>Contact</h4>
            <ul className={styles.contactList}>
              <li>
                <a href={`mailto:${ORG_INFO.email}`} className={styles.footerLink}>
                  {ORG_INFO.email}
                </a>
              </li>
              <li>
                <a href={`tel:${ORG_INFO.phone.replace(/\D/g, '')}`} className={styles.footerLink}>
                  {ORG_INFO.phone}
                </a>
              </li>
              <li className={styles.footerText}>{ORG_INFO.location}</li>
            </ul>
          </div>

          {/* Organization Section */}
          <div className={styles.footerSection}>
            <h4 className={styles.footerHeading}>Organization</h4>
            <p className={styles.footerText}>{ORG_INFO.name}</p>
            <p className={styles.footerText}>{ORG_INFO.nameChinese}</p>
            <p className={styles.footerText} style={{ marginTop: '1rem' }}>
              NCCAS is a nonprofit organization
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className={styles.copyright}>
          <p>&copy; {currentYear} {ORG_INFO.abbreviation}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
