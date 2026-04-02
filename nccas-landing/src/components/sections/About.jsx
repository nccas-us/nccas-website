import Section from '../ui/Section';
import styles from '../../styles/About.module.css';

const About = () => {
  const features = [
    {
      title: 'Cultural Events',
      description: 'Celebrate Chinese festivals, traditions, and cultural heritage through community gatherings and events.',
      icon: '🎊'
    },
    {
      title: 'Community Support',
      description: 'Connect with fellow Chinese Americans and build lasting friendships in the Triangle area.',
      icon: '🤝'
    },
    {
      title: 'Youth Programs',
      description: 'Engage the next generation with educational activities and cultural learning opportunities.',
      icon: '👨‍👩‍👧‍👦'
    },
    {
      title: 'Senior Services',
      description: 'Provide resources, activities, and support for our respected senior community members.',
      icon: '🏛️'
    }
  ];

  return (
    <Section id="about" background="light" size="large">
      <div className={styles.aboutHeader}>
        <h2 className={styles.aboutTitle}>About NCCAS</h2>
        <p className={styles.aboutDescription}>
          The North Carolina Chinese American Society (NCCAS) is dedicated to promoting Chinese culture,
          fostering community connections, and supporting the Chinese American community in North Carolina.
          We bring together individuals and families through cultural events, educational programs, and community services.
        </p>
      </div>

      <div className={styles.featuresGrid}>
        {features.map((feature, index) => (
          <div key={index} className={styles.featureCard}>
            <div className={styles.featureIcon}>{feature.icon}</div>
            <h3 className={styles.featureTitle}>{feature.title}</h3>
            <p className={styles.featureDescription}>{feature.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default About;
