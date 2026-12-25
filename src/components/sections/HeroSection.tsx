import React from 'react';
import heroImage from '../../assets/images/hero-yoga.jpg';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  onReadMore: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReadMore }) => {
  return (
    <section
      id="home"
      className={styles.hero}
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.overlayBox}>
          <h1 className={styles.headline}>
            YOU CANNOT DO YOGA
            <br />
            YOGA IS YOUR NATURAL STATE
          </h1>
          <button
            type="button"
            className={`pill-outline-btn pill-outline-btn--white ${styles.ctaBtn}`}
            onClick={onReadMore}
          >
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
};
