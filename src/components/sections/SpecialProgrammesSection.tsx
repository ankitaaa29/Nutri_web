import React from 'react';
import { SectionHeader } from '../common/SectionHeader';
import { SPECIAL_PROGRAMMES } from '../../data/siteContent';
import type { Programme } from '../../types/wellness';
import styles from './SpecialProgrammesSection.module.css';

interface SpecialProgrammesSectionProps {
  onSelectProgramme: (programme: Programme) => void;
}

export const SpecialProgrammesSection: React.FC<SpecialProgrammesSectionProps> = ({
  onSelectProgramme,
}) => {
  return (
    <section id="programmes" className={styles.section}>
      <div className="container">
        <SectionHeader
          title="SPECIAL PROGRAMMES"
          subtitle="Nayatan Wellness Centre Featured Program"
        />

        <div className={styles.grid}>
          {SPECIAL_PROGRAMMES.map((programme) => (
            <article key={programme.id} className={styles.card}>
              <button
                type="button"
                className={styles.cardButton}
                onClick={() => onSelectProgramme(programme)}
                aria-label={`View details for ${programme.title}`}
              >
                <div className={styles.imageWrapper}>
                  <img
                    src={programme.image}
                    alt={programme.imageAlt}
                    className={styles.cardImage}
                  />
                </div>
                <h3 className={styles.cardTitle}>{programme.title}</h3>
                <p className={styles.cardDesc}>{programme.description}</p>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
