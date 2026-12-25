import React from 'react';
import styles from './FloatingStoreTab.module.css';

interface FloatingStoreTabProps {
  onClick: () => void;
}

export const FloatingStoreTab: React.FC<FloatingStoreTabProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      className={styles.tab}
      onClick={onClick}
      aria-label="Open Organic Store"
    >
      Organic Store
    </button>
  );
};
