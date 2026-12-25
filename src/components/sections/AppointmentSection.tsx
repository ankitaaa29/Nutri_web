import React, { useEffect, useState } from 'react';
import appointmentWomanImg from '../../assets/images/appointment-woman.jpg';
import type { AppointmentFormValues } from '../../types/wellness';
import styles from './AppointmentSection.module.css';

interface AppointmentSectionProps {
  prefillSubject?: string;
}

const INITIAL_VALUES: AppointmentFormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  prefillSubject = '',
}) => {
  const [formValues, setFormValues] = useState<AppointmentFormValues>(INITIAL_VALUES);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    if (prefillSubject) {
      setFormValues((prev) => ({
        ...prev,
        message: `Interested in: ${prefillSubject}`,
      }));
      setStatusMessage(null);
    }
  }, [prefillSubject]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = formValues.name.trim();
    const trimmedEmail = formValues.email.trim();
    const trimmedPhone = formValues.phone.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in your name, email, and phone number.',
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: `Thank you, ${trimmedName}. Your appointment request has been received.`,
    });
    setFormValues(INITIAL_VALUES);
  };

  return (
    <section
      id="appointment"
      className={styles.section}
      style={{ backgroundImage: `url(${appointmentWomanImg})` }}
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.formCard}>
          <h2 className={styles.heading}>MAKE AN APPOINTMENT</h2>

          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <input
              type="text"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Name"
              aria-label="Name"
              className={styles.input}
              required
            />
            <input
              type="email"
              name="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="Email"
              aria-label="Email"
              className={styles.input}
              required
            />
            <input
              type="tel"
              name="phone"
              value={formValues.phone}
              onChange={handleChange}
              placeholder="Phone"
              aria-label="Phone"
              className={styles.input}
              required
            />
            <textarea
              name="message"
              value={formValues.message}
              onChange={handleChange}
              placeholder="Message"
              aria-label="Message"
              className={styles.textarea}
            />

            <div className={styles.submitWrapper}>
              <button type="submit" className="pill-outline-btn pill-outline-btn--white">
                SUBMIT
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                className={`${styles.feedback} ${
                  statusMessage.type === 'error'
                    ? styles.feedbackError
                    : styles.feedbackSuccess
                }`}
              >
                {statusMessage.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
