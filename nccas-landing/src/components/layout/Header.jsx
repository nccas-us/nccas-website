import { useState } from 'react';
import { ORG_INFO, PAST_EVENT_PAGES, UPCOMING_EVENTS } from '../../utils/constants';
import { useLanguage } from '../../i18n/LanguageContext';
import HashLink from '../ui/HashLink';
import styles from '../../styles/Header.module.css';
import nccasLogo from '../../assets/images/nccas-logo.webp';

const NAV_IDS = ['home', 'about', 'leadership', 'events', 'gallery', 'sponsors', 'contact'];

const Header = ({ activeNavId }) => {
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
          <HashLink
            to="/"
            className={styles.logoLink}
            onClick={closeMobileMenu}
          >
            <img src={nccasLogo} alt={ORG_INFO.name} className={styles.logoImage} />
            <div className={styles.logoTextGroup}>
              <span className={styles.logoText}>{ORG_INFO.abbreviation}</span>
              <span className={styles.logoSubtext}>{ORG_INFO.nameChinese}</span>
            </div>
          </HashLink>
        </div>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {navLinks.map((link) => {
              const navLink = (
                <HashLink
                  to={link.id === 'home' ? '/' : `/${link.id}`}
                  className={`${styles.navLink} ${link.id === activeNavId ? styles.active : ''}`}
                >
                  {link.label}
                </HashLink>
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
                          <HashLink
                            to="/upcoming-events"
                            className={styles.dropdownLink}
                            onClick={closeEventsMenu}
                          >
                            {t.nav.upcomingEvents}
                          </HashLink>
                          <ul className={styles.dropdownList}>
                            {upcomingEvents.map((event) => (
                              <li key={event.key}>
                                <HashLink
                                  to={`/${event.id}`}
                                  className={`${styles.dropdownLink} ${styles.dropdownSubLink}`}
                                  onClick={closeEventsMenu}
                                >
                                  {event.label}
                                </HashLink>
                              </li>
                            ))}
                          </ul>
                        </li>
                      )}
                      <li>
                        <HashLink
                          to="/past-events"
                          className={styles.dropdownLink}
                          onClick={closeEventsMenu}
                        >
                          {t.nav.pastEvents}
                        </HashLink>
                        <ul className={styles.dropdownList}>
                          {pastEventPages.map((page) => (
                            <li key={page.key}>
                              <HashLink
                                to={page.path}
                                className={`${styles.dropdownLink} ${styles.dropdownSubLink}`}
                                onClick={closeEventsMenu}
                              >
                                {page.label}
                              </HashLink>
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
                <HashLink
                  to={link.id === 'home' ? '/' : `/${link.id}`}
                  className={styles.mobileNavLink}
                  onClick={closeMobileMenu}
                >
                  {link.label}
                </HashLink>
                {link.id === 'events' && (
                  <ul className={styles.mobileSubList}>
                    {upcomingEvents.length > 0 && (
                      <li>
                        <HashLink
                          to="/upcoming-events"
                          className={`${styles.mobileNavLink} ${styles.mobileNavSubLink}`}
                          onClick={closeMobileMenu}
                        >
                          {t.nav.upcomingEvents}
                        </HashLink>
                        <ul className={styles.mobileSubList}>
                          {upcomingEvents.map((event) => (
                            <li key={event.key}>
                              <HashLink
                                to={`/${event.id}`}
                                className={`${styles.mobileNavLink} ${styles.mobileNavSubSubLink}`}
                                onClick={closeMobileMenu}
                              >
                                {event.label}
                              </HashLink>
                            </li>
                          ))}
                        </ul>
                      </li>
                    )}
                    <li>
                      <HashLink
                        to="/past-events"
                        className={`${styles.mobileNavLink} ${styles.mobileNavSubLink}`}
                        onClick={closeMobileMenu}
                      >
                        {t.nav.pastEvents}
                      </HashLink>
                      <ul className={styles.mobileSubList}>
                        {pastEventPages.map((page) => (
                          <li key={page.key}>
                            <HashLink
                              to={page.path}
                              className={`${styles.mobileNavLink} ${styles.mobileNavSubSubLink}`}
                              onClick={closeMobileMenu}
                            >
                              {page.label}
                            </HashLink>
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
