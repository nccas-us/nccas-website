import Section from '../ui/Section';
import styles from '../../styles/Events.module.css';
import carnival2026Flyer from '../../assets/images/carniva 2026 flyer.jpg';

const highlights = [
  'Cultural performances & talent showcases',
  'Family-friendly activities & interactive experiences',
  'Multicultural and traditional exhibitions',
  'Hometown flavors & shared cuisine',
];

const Events = () => {
  return (
    <Section id="events" background="light" size="large">
      <div className={styles.header}>
        <h2 className={styles.title}>Upcoming Events</h2>
        <p className={styles.subtitle}>Join us for community gatherings that celebrate culture, friendship, and shared heritage.</p>
      </div>

      <article className={styles.eventCard}>
        {/* Flyer */}
        <div className={styles.flyerWrapper}>
          <img
            src={carnival2026Flyer}
            alt="2026 Spring Carnival flyer — NCCAS, Saturday May 30 at Lake Wheeler Park"
            className={styles.flyer}
            loading="lazy"
          />
        </div>

        {/* Details */}
        <div className={styles.details}>
          <div className={styles.badge}>🌸 Spring Carnival 2026</div>
          <a href="https://tinyurl.com/2026-spring-carnival" target="_blank" rel="noopener noreferrer" className={styles.ticketLink}>
            🎟️ Purchase Tickets
          </a>

          <p className={styles.eventSubtitle}>NCCAS 2026 Spring Carnival Grand Opening</p>

          {/* Date / Location */}
          <ul className={styles.metaList}>
            <li className={styles.metaItem}>
              <span className={styles.metaIcon}>📅</span>
              <span><strong>Saturday, May 30, 2026</strong> · 10:00 AM – 4:00 PM</span>
            </li>
            <li className={styles.metaItem}>
              <span className={styles.metaIcon}>📍</span>
              <span><strong>Lake Wheeler Park</strong></span>
            </li>
          </ul>

          {/* Description */}
          <div className={styles.description}>
            <p>
              As the gentle spring breeze sweeps across the green fields, nature awakens—vibrant and full of life.
              Friends, are your memories awakening too?
            </p>
            <p>
              Following our beloved spring, mid-autumn, and Lunar New Year celebrations, the{' '}
              <strong>North Carolina Chinese American Society</strong> is proud to bring you the{' '}
              <strong>2026 Spring Carnival</strong>—returning in full swing this May!
            </p>
          </div>

          {/* Highlights */}
          <div className={styles.highlights}>
            <h4 className={styles.highlightsTitle}>🏮 Event Highlights</h4>
            <ul className={styles.highlightsList}>
              {highlights.map((item, i) => (
                <li key={i} className={styles.highlightItem}>
                  <span className={styles.checkmark}>✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <p className={styles.cta}>
            Bring your family, invite your friends—<strong>NCCAS looks forward to welcoming you!</strong>
          </p>
          <p className={styles.cta}>
            <a href="https://tinyurl.com/2026-spring-carnival" target="_blank" rel="noopener noreferrer" className={styles.ticketLink}>
              🎟️ Purchase Tickets
            </a>
          </p>
        </div>
      </article>
    </Section>
  );
};

export default Events;
