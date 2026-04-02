import { useState } from 'react';
import { Link } from 'react-scroll';
import { ORG_INFO, NAV_LINKS } from '../../utils/constants';
import styles from '../../styles/Header.module.css';
import nccasLogo from '../../assets/images/NCCAS logo Chinese.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <Link
            to="home"
            smooth={true}
            duration={500}
            className={styles.logoLink}
            onClick={closeMobileMenu}
          >
            <img src={nccasLogo} alt={ORG_INFO.name} className={styles.logoImage} />
            <div className={styles.logoTextGroup}>
              <span className={styles.logoText}>{ORG_INFO.abbreviation}</span>
              <span className={styles.logoSubtext}>{ORG_INFO.nameChinese}</span>
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.id}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  spy={true}
                  activeClass={styles.active}
                  className={styles.navLink}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={styles.mobileMenuButton}
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span className={isMobileMenuOpen ? styles.hamburgerOpen : styles.hamburger}>
            <span></span>
            <span></span>
            <span></span>
          </span>
        </button>

        {/* Mobile Navigation */}
        <nav
          className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.mobileNavOpen : ''}`}
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileNavList}>
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <Link
                  to={link.id}
                  smooth={true}
                  duration={500}
                  offset={-70}
                  className={styles.mobileNavLink}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
