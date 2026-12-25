import React from 'react';
import packageBannerImg from '../../assets/images/package-banner-bg.jpg';
import styles from './PackageBanner.module.css';

interface PackageBannerProps {
  onViewPackage: () => void;
}

export const PackageBanner: React.FC<PackageBannerProps> = ({ onViewPackage }) => {
  return (
    <section
      id="packages"
      className={styles.banner}
      style={{ backgroundImage: `url(${packageBannerImg})` }}
    >
      <div className={styles.overlay} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <h2 className={styles.heading}>
          CHOOSE YOUR PACKAGE AND START YOUR TRAINING
        </h2>
        <button
          type="button"
          className="pill-outline-btn pill-outline-btn--white"
          onClick={onViewPackage}
        >
          VIEW PACKAGE
        </button>
      </div>
    </section>
  );
};
