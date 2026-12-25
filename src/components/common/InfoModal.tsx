import React, { useEffect } from 'react';
import { X, Check } from 'lucide-react';
import type { ModalType, Programme } from '../../types/wellness';
import { ORGANIC_PRODUCTS, WELLNESS_PACKAGES } from '../../data/siteContent';
import styles from './InfoModal.module.css';

interface InfoModalProps {
  modalType: ModalType;
  selectedProgramme: Programme | null;
  onClose: () => void;
  onBookProgramme: (programmeTitle: string) => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  modalType,
  selectedProgramme,
  onClose,
  onBookProgramme,
}) => {
  useEffect(() => {
    if (!modalType) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalType, onClose]);

  if (!modalType) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {modalType === 'about' && (
          <div>
            <h3 id="modal-heading" className={styles.heading}>
              About Nayatan Wellness
            </h3>
            <p className={styles.lead}>
              A holistic sanctuary integrating traditional yogic science, therapeutic healing,
              mindful nutrition, and restorative spa care.
            </p>
            <p className={styles.bodyText}>
              At Nayatan Wellness, our certified yoga acharyas, physiotherapists, and nutrition
              consultants work closely with each member to craft sustainable daily practices.
              Whether you are taking your first mindful breath on the mat or deepening a lifelong
              discipline, our studio provides personalized guidance for every stage of life.
            </p>
            <div className={styles.highlights}>
              <div className={styles.highlightItem}>
                <Check size={16} className={styles.checkIcon} />
                <span>Certified &amp; experienced yoga instructors</span>
              </div>
              <div className={styles.highlightItem}>
                <Check size={16} className={styles.checkIcon} />
                <span>Personalized therapeutic &amp; prenatal care</span>
              </div>
              <div className={styles.highlightItem}>
                <Check size={16} className={styles.checkIcon} />
                <span>Balanced nutritional counseling &amp; organic remedies</span>
              </div>
            </div>
          </div>
        )}

        {modalType === 'packages' && (
          <div>
            <h3 id="modal-heading" className={styles.heading}>
              Wellness &amp; Yoga Packages
            </h3>
            <p className={styles.lead}>
              Choose a training plan tailored to your lifestyle and wellness goals.
            </p>
            <div className={styles.packageGrid}>
              {WELLNESS_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`${styles.packageCard} ${
                    pkg.recommended ? styles.packageCardFeatured : ''
                  }`}
                >
                  {pkg.recommended && <span className={styles.badge}>Most Popular</span>}
                  <h4 className={styles.packageName}>{pkg.name}</h4>
                  <div className={styles.packagePrice}>
                    <span>{pkg.price}</span>
                    <small>/{pkg.billingCycle}</small>
                  </div>
                  <ul className={styles.featureList}>
                    {pkg.features.map((feat) => (
                      <li key={feat}>
                        <Check size={14} className={styles.checkIcon} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className={styles.primaryBtn}
                    onClick={() => onBookProgramme(`${pkg.name} Package`)}
                  >
                    Book Consultation
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {modalType === 'store' && (
          <div>
            <h3 id="modal-heading" className={styles.heading}>
              Nayatan Organic Store
            </h3>
            <p className={styles.lead}>
              Curated herbal blends, cold-pressed oils, and eco-friendly yoga essentials.
            </p>
            <div className={styles.productList}>
              {ORGANIC_PRODUCTS.map((product) => (
                <div key={product.id} className={styles.productItem}>
                  <div>
                    <span className={styles.productCategory}>{product.category}</span>
                    <h4 className={styles.productName}>{product.name}</h4>
                    <p className={styles.productDesc}>{product.description}</p>
                  </div>
                  <div className={styles.productAction}>
                    <span className={styles.productPrice}>{product.price}</span>
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      onClick={() => onBookProgramme(`Order Inquiry: ${product.name}`)}
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {modalType === 'programme' && selectedProgramme && (
          <div>
            <h3 id="modal-heading" className={styles.heading}>
              {selectedProgramme.title}
            </h3>
            <img
              src={selectedProgramme.image}
              alt={selectedProgramme.imageAlt}
              className={styles.modalImage}
            />
            <p className={styles.bodyText}>{selectedProgramme.details}</p>
            <div className={styles.metaRow}>
              <div>
                <strong>Duration:</strong> {selectedProgramme.duration}
              </div>
              <div>
                <strong>Schedule:</strong> {selectedProgramme.schedule}
              </div>
            </div>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => onBookProgramme(selectedProgramme.title)}
            >
              Book This Programme
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
