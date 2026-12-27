import { useState } from 'react';
import { Link } from 'react-scroll';
import { ORG_INFO, PAST_EVENT_PAGES, UPCOMING_EVENTS } from '../../utils/constants';
import { useLanguage } from '../../i18n/LanguageContext';
import styles from '../../styles/Header.module.css';
import nccasLogo from '../../assets/images/nccas-logo.webp';

const NAV_IDS = ['home', 'about', 'leadership', 'events', 'gallery', 'contact'];

// Scrolls to a home-page section; on sub-pages it links back to the home page at that section
const SectionLink = ({ to, isHome, className, onClick, children, ...scrollProps }) =>
  isHome ? (
    <Link to={to} smooth={true} duration={500} className={className} onClick={onClick} {...scrollProps}>
      {children}
    </Link>
  ) : (
    <a href={`#/${to}`} className={className} onClick={onClick}>
      {children}
    </a>
  );

const Header = ({ isHome = true }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEventsMenuOpen, setIsEventsMenuOpen] = useState(false);
  const { language, t, toggleLanguage } = useLanguage();

  const navLinks = NAV_IDS.map(id => ({ id, label: t.nav[id] }));
  const upcomingEvents = UPCOMING_EVENTS.map(event => ({ ...event, label: t.nav.upcomingEventItems[event.key] }));
  const pastEventPages = PAST_EVENT_PAGES.map(page => ({ ...page, label: t.nav.pastEventPages[page.key] }));

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const closeEventsMenu = () => {
    setIsEventsMenuOpen(false);
  };

  const handleEventsMenuBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      closeEventsMenu();
    }
  };

  const handleEventsMenuKeyDown = (e) => {
    if (e.key === 'Escape') {
      closeEventsMenu();
    }
  };

  return (
    <header className={styles.header}>
      <div className={`container ${styles.headerContainer}`}>
        {/* Logo */}
        <div className={styles.logo}>
          <SectionLink
            to="home"
            isHome={isHome}
            className={styles.logoLink}
            onClick={closeMobileMenu}
          >
            <img src={nccasLogo} alt={ORG_INFO.name} className={styles.logoImage} />
            <div className={styles.logoTextGroup}>
              <span className={styles.logoText}>{ORG_INFO.abbreviation}</span>
              <span className={styles.logoSubtext}>{ORG_INFO.nameChinese}</span>
            </div>
          </SectionLink>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              const navLink = (
                <SectionLink
                  to={link.id}
                  isHome={isHome}
                  offset={-80}
                  spy={true}
                  activeClass={styles.active}
                  className={`${styles.navLink} ${!isHome && link.id === 'events' ? styles.active : ''}`}
                >
                  {link.label}
                </SectionLink>
              );

              if (link.id !== 'events') {
                return <li key={link.id}>{navLink}</li>;
              }

              return (
                <li
                  key={link.id}
                  className={`${styles.dropdown} ${isEventsMenuOpen ? styles.dropdownOpen : ''}`}
                  onBlur={handleEventsMenuBlur}
                  onKeyDown={handleEventsMenuKeyDown}
                >
                  {navLink}
                  <button
                    type="button"
                    className={styles.dropdownToggle}
                    onClick={() => setIsEventsMenuOpen(!isEventsMenuOpen)}
                    aria-label={t.nav.eventsSubmenu}
                    aria-expanded={isEventsMenuOpen}
                    aria-controls="events-submenu"
                  >
                    ▾
                  </button>
                  <div className={styles.dropdownMenu} id="events-submenu">
                    <ul className={styles.dropdownList}>
                      {upcomingEvents.length > 0 && (
                        <li>
                          <SectionLink
                            to="upcoming-events"
                            isHome={isHome}
                            offset={-80}
                            className={styles.dropdownLink}
                            onClick={closeEventsMenu}
                          >
                            {t.nav.upcomingEvents}
                          </SectionLink>
                          <ul className={styles.dropdownList}>
                            {upcomingEvents.map((event) => (
                              <li key={event.key}>
                                <SectionLink
                                  to={event.id}
                                  isHome={isHome}
                                  offset={-80}
                                  className={`${styles.dropdownLink} ${styles.dropdownSubLink}`}
                                  onClick={closeEventsMenu}
                                >
                                  {event.label}
                                </SectionLink>
                              </li>
                            ))}
                          </ul>
                        </li>
                      )}
                      <li>
                        <SectionLink
                          to="past-events"
                          isHome={isHome}
                          offset={-80}
                          className={styles.dropdownLink}
                          onClick={closeEventsMenu}
                        >
                          {t.nav.pastEvents}
                        </SectionLink>
                        <ul className={styles.dropdownList}>
                          {pastEventPages.map((page) => (
                            <li key={page.key}>
                              <a
                                href={`#${page.path}`}
                                className={`${styles.dropdownLink} ${styles.dropdownSubLink}`}
                                onClick={closeEventsMenu}
                              >
                                {page.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </li>
                    </ul>
                  </div>
                </li>
              );
            })}
            <li>
              <button
                className={styles.langToggle}
                onClick={toggleLanguage}
                aria-label={language === 'en' ? 'Switch to Chinese' : 'Switch to English'}
              >
                {language === 'en' ? '中文' : 'EN'}
              </button>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <div className={styles.mobileActions}>
          <button
            className={styles.langToggle}
            onClick={toggleLanguage}
            aria-label={language === 'en' ? 'Switch to Chinese' : 'Switch to English'}
          >
            {language === 'en' ? '中文' : 'EN'}
          </button>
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
        </div>

        {/* Mobile Navigation */}
        <nav
          className={`${styles.mobileNav} ${isMobileMenuOpen ? styles.mobileNavOpen : ''}`}
          aria-label="Mobile navigation"
        >
          <ul className={styles.mobileNavList}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <SectionLink
                  to={link.id}
                  isHome={isHome}
                  offset={-70}
                  className={styles.mobileNavLink}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </SectionLink>
                {link.id === 'events' && (
                  <ul className={styles.mobileSubList}>
                    {upcomingEvents.length > 0 && (
                      <li>
                        <SectionLink
                          to="upcoming-events"
                          isHome={isHome}
                          offset={-70}
                          className={`${styles.mobileNavLink} ${styles.mobileNavSubLink}`}
                          onClick={closeMobileMenu}
                        >
                          {t.nav.upcomingEvents}
                        </SectionLink>
                        <ul className={styles.mobileSubList}>
                          {upcomingEvents.map((event) => (
                            <li key={event.key}>
                              <SectionLink
                                to={event.id}
                                isHome={isHome}
                                offset={-70}
                                className={`${styles.mobileNavLink} ${styles.mobileNavSubSubLink}`}
                                onClick={closeMobileMenu}
                              >
                                {event.label}
                              </SectionLink>
                            </li>
                          ))}
                        </ul>
                      </li>
                    )}
                    <li>
                      <SectionLink
                        to="past-events"
                        isHome={isHome}
                        offset={-70}
                        className={`${styles.mobileNavLink} ${styles.mobileNavSubLink}`}
                        onClick={closeMobileMenu}
                      >
                        {t.nav.pastEvents}
                      </SectionLink>
                      <ul className={styles.mobileSubList}>
                        {pastEventPages.map((page) => (
                          <li key={page.key}>
                            <a
                              href={`#${page.path}`}
                              className={`${styles.mobileNavLink} ${styles.mobileNavSubSubLink}`}
                              onClick={closeMobileMenu}
                            >
                              {page.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </li>
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
