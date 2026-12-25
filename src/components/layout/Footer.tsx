import React from 'react';
import { ArrowUp } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { SocialIcons } from '../common/SocialIcons';
import {
  FOOTER_QUICK_LINKS,
  SITE_CONTACT,
  SPECIAL_PROGRAMMES,
} from '../../data/siteContent';
import type { Programme } from '../../types/wellness';
import styles from './Footer.module.css';

interface FooterProps {
  activeNavId: string;
  onSelectNav: (id: string, href: string) => void;
  onSelectProgramme: (programme: Programme) => void;
}

export const Footer: React.FC<FooterProps> = ({
  activeNavId,
  onSelectNav,
  onSelectProgramme,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.mainSection}>
        <div className={`container ${styles.grid}`}>
          {/* Column 1: Brand summary & social circles */}
          <div className={styles.brandCol}>
            <div className={styles.logoCard}>
              <BrandLogo compact />
            </div>
            <p className={styles.brandBio}>
              Nayatan Wellness is a holistic wellness center dedicated to honoring and
              supporting each individual&apos;s journey toward personal growth, balance, and
              inner peace.
            </p>
            <SocialIcons variant="footer" />
          </div>

          {/* Column 2: Contact Us */}
          <div>
            <h3 className={styles.colHeading}>CONTACT US</h3>
            <div className={styles.contactGroup}>
              <span className={styles.contactLabel}>ADDRESS</span>
              <address className={styles.contactValue}>
                {SITE_CONTACT.addressLines.map((line) => (
                  <span key={line} className={styles.addressLine}>
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div className={styles.contactGroup}>
              <span className={styles.contactLabel}>MOBILE</span>
              <a href={`tel:${SITE_CONTACT.mobile.replace(/\s+/g, '')}`} className={styles.contactLink}>
                {SITE_CONTACT.mobile}
              </a>
            </div>
            <div className={styles.contactGroup}>
              <span className={styles.contactLabel}>PHONE</span>
              <a href={`tel:${SITE_CONTACT.phone.replace(/\s+/g, '')}`} className={styles.contactLink}>
                {SITE_CONTACT.phone}
              </a>
            </div>
            <div className={styles.contactGroup}>
              <span className={styles.contactLabel}>EMAIL</span>
              <a href={`mailto:${SITE_CONTACT.email}`} className={styles.contactLink}>
                {SITE_CONTACT.email}
              </a>
            </div>
          </div>

          {/* Column 3: Quick Link */}
          <div>
            <h3 className={styles.colHeading}>QUICK LINK</h3>
            <ul className={styles.linkList}>
              {FOOTER_QUICK_LINKS.map((link) => {
                const isActive = link.id === activeNavId;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`${styles.quickLink} ${isActive ? styles.quickLinkActive : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectNav(link.id, link.href);
                      }}
                    >
                      <span className={styles.bulletChevron} aria-hidden="true">
                        &rsaquo;
                      </span>
                      <span>{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 4: Special */}
          <div>
            <h3 className={styles.colHeading}>SPECIAL</h3>
            <ul className={styles.specialList}>
              {SPECIAL_PROGRAMMES.map((programme) => (
                <li key={programme.id}>
                  <button
                    type="button"
                    className={styles.specialLink}
                    onClick={() => onSelectProgramme(programme)}
                  >
                    <span className={styles.bulletDot} aria-hidden="true">
                      &bull;
                    </span>
                    <span>{programme.footerLabel}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <button
          type="button"
          className={styles.scrollTopBtn}
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <ArrowUp size={16} strokeWidth={1.8} />
        </button>
      </div>

      <div className={styles.bottomBar}>
        <p className={styles.copyright}>
          &copy; 2020 Nayatan Wellness All Rights Reserved | Design &amp; Developed By Nayatan
          Web Technology
        </p>
      </div>
    </footer>
  );
};
