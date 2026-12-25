import React from 'react';
import welcomeImage from '../../assets/images/welcome-yoga.jpg';
import styles from './WelcomeSection.module.css';

interface WelcomeSectionProps {
  onReadMore: () => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onReadMore }) => {
  return (
    <section id="about" className={styles.welcome}>
      <div className={styles.leftColumn}>
        <div className={styles.contentWrapper}>
          <h2 className={styles.headingPrimary}>WELCOME TO</h2>
          <h3 className={styles.headingSecondary}>NAYATAN WELLNESS</h3>
          <p className={styles.description}>
            <strong className={styles.brandInline}>Nayatan Wellness</strong> is a registered
            wellness center with the mission of honoring and embracing each individual&apos;s
            journey toward personal growth, wellbeing, and fulfillment. We offer quality yoga
            and wellness programs to people of all ages and from all walks of life, along with
            specialized courses designed to help adopt yoga as a lifelong learning process.
          </p>
          <button
            type="button"
            className={`pill-outline-btn pill-outline-btn--dark ${styles.ctaBtn}`}
            onClick={onReadMore}
          >
            READ MORE
          </button>
        </div>
      </div>

      <div className={styles.rightColumn}>
        <img
          src={welcomeImage}
          alt="Practitioners seated cross-legged in meditation pose"
          className={styles.photo}
        />
      </div>
    </section>
  );
};
