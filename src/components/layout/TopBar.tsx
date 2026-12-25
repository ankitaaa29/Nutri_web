import React from 'react';
import { SocialIcons } from '../common/SocialIcons';
import { SITE_CONTACT } from '../../data/siteContent';
import styles from './TopBar.module.css';

interface TopBarProps {
  onOpenStore: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenStore }) => {
  return (
    <div className={styles.topBar}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.contactInfo}>
          <span>
            Call:{' '}
            <a href={`tel:${SITE_CONTACT.topBarPhoneHref}`} className={styles.contactLink}>
              {SITE_CONTACT.topBarPhone}
            </a>
          </span>
          <span className={styles.separator} aria-hidden="true">
            |
          </span>
          <span>
            Email:{' '}
            <a href={`mailto:${SITE_CONTACT.email}`} className={styles.contactLink}>
              {SITE_CONTACT.email}
            </a>
          </span>
        </div>

        <div className={styles.rightActions}>
          <SocialIcons variant="topbar" />
          <button
            type="button"
            className={styles.storeButton}
            onClick={onOpenStore}
          >
            Organic Store
          </button>
        </div>
      </div>
    </div>
  );
};
