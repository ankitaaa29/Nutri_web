import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { TESTIMONIALS } from '../../data/siteContent';
import styles from './TestimonialsSection.module.css';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className={styles.section}>
      <div className="container">
        <SectionHeader
          title="WHAT PEOPLE SAY ABOUT US"
          subtitle="Don't take our word. See our testimonials."
        />

        <div className={styles.grid}>
          {TESTIMONIALS.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.quoteBox}>
                <p className={styles.quoteText}>{item.quote}</p>
              </div>
              <div className={styles.authorRow}>
                <div className={styles.avatarRing}>
                  <img
                    src={item.avatar}
                    alt={item.avatarAlt}
                    className={styles.avatarImg}
                  />
                </div>
                <span className={styles.authorName}>{item.authorName}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
