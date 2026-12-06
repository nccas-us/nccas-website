import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import styles from '../../styles/Leadership.module.css';
import boardPhoto from '../../assets/images/board-2026.webp';
import execPhoto1 from '../../assets/images/executive-committee-2026-1.webp';
import execPhoto2 from '../../assets/images/executive-committee-2026-2.webp';

const Leadership = () => {
  const { t } = useLanguage();
  const l = t.leadership;

  return (
    <Section id="leadership" background="white" size="large">
      <div className={styles.header}>
        <h2 className={styles.title}>{l.title}</h2>
        <p className={styles.subtitle}>{l.subtitle}</p>
      </div>

      {/* Member Organizations */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>{l.memberOrgsTitle}</h3>
        <p className={styles.note}>{l.memberOrgsNote}</p>
        <ul className={styles.orgGrid}>
          {l.memberOrgs.map((org, i) => (
            <li key={i} className={styles.orgItem}>{org}</li>
          ))}
        </ul>
      </div>

      {/* Board of Directors */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>{l.boardTitle}</h3>
        <img src={boardPhoto} alt={l.boardTitle} className={styles.photoHalf} loading="lazy" width={1024} height={757} />

        <div className={styles.chairCard}>
          <span className={styles.chairLabel}>{l.boardChairTitle}</span>
          <span className={styles.chairName}>{l.boardChair.name}</span>
          <span className={styles.term}>{l.boardChair.term}</span>
        </div>

        <h4 className={styles.subTitle}>{l.boardMembersTitle}</h4>
        <ul className={styles.memberList}>
          {l.boardMembers.map((m, i) => (
            <li key={i} className={styles.memberItem}>
              <span className={styles.memberName}>{m.name}</span>
              <span className={styles.term}>{m.term}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Executive Committee */}
      <div className={styles.block}>
        <h3 className={styles.blockTitle}>{l.execTitle}</h3>
        <div className={styles.photoRow}>
          <img src={execPhoto1} alt={l.execTitle} className={styles.photo} loading="lazy" width={1024} height={682} />
          <img src={execPhoto2} alt={l.execTitle} className={styles.photo} loading="lazy" width={1024} height={866} />
        </div>
        <p className={styles.note}>{l.execNote}</p>
        <div className={styles.execGrid}>
          {l.execMembers.map((m, i) => (
            <div key={i} className={styles.execCard}>
              <span className={styles.execRole}>{m.role}</span>
              <span className={styles.execNames}>{m.names.join('、')}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Leadership;
