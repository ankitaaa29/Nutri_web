import React from 'react';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.divider} aria-hidden="true">
        <span className={styles.line} />
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.emblem}
        >
          <circle cx="12" cy="5.5" r="2.3" fill="#D93829" />
          <path
            d="M7 18.5C8.5 14 10.5 11.5 12 11.5C13.5 11.5 15.5 14 17 18.5"
            stroke="#D93829"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 18.5H18.5"
            stroke="#D93829"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span className={styles.line} />
      </div>
      <p className={styles.subtitle}>{subtitle}</p>
    </div>
  );
};
