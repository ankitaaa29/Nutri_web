import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../common/BrandLogo';
import { NAV_ITEMS } from '../../data/siteContent';
import styles from './Navbar.module.css';

interface NavbarProps {
  activeNavId: string;
  onSelectNav: (id: string, href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeNavId, onSelectNav }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    href: string,
  ) => {
    event.preventDefault();
    onSelectNav(id, href);
    setMobileMenuOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={`container ${styles.inner}`}>
        <a
          href="#home"
          className={styles.logoLink}
          onClick={(e) => handleLinkClick(e, 'home', '#home')}
          aria-label="Nayatan Wellness Home"
        >
          <BrandLogo />
        </a>

        <nav className={styles.desktopNav} aria-label="Main Navigation">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    onClick={(e) => handleLinkClick(e, item.id, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className={styles.mobileDrawer} aria-label="Mobile Navigation">
          <ul className={styles.mobileList}>
            {NAV_ITEMS.map((item) => {
              const isActive = item.id === activeNavId;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                    onClick={(e) => handleLinkClick(e, item.id, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
};
