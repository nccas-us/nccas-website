import { useEffect, useState } from 'react';
import styles from '../../styles/Hero.module.css';

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// Counts down to `start`, then shows the "on now" / "ended" text
const Countdown = ({ start, end, labels }) => {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), SECOND);
    return () => clearInterval(timer);
  }, []);

  const left = Date.parse(start) - now;

  if (left <= 0) {
    return (
      <div className={styles.countdown}>
        <p className={styles.countdownStatus}>{now < Date.parse(end) ? labels.onNow : labels.ended}</p>
      </div>
    );
  }

  const units = [
    { label: labels.days, value: Math.floor(left / DAY) },
    { label: labels.hours, value: Math.floor((left % DAY) / HOUR) },
    { label: labels.minutes, value: Math.floor((left % HOUR) / MINUTE) },
    { label: labels.seconds, value: Math.floor((left % MINUTE) / SECOND) },
  ];

  return (
    <div className={styles.countdown} role="timer">
      <p className={styles.countdownTitle}>{labels.title}</p>
      <ul className={styles.countdownGrid}>
        {units.map((unit) => (
          <li key={unit.label} className={styles.countdownUnit}>
            <span className={styles.countdownValue}>{String(unit.value).padStart(2, '0')}</span>
            <span className={styles.countdownLabel}>{unit.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Countdown;
