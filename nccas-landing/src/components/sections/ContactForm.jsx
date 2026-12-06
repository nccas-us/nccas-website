import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import Button from '../ui/Button';
import { ORG_INFO } from '../../utils/constants';
import styles from '../../styles/ContactForm.module.css';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const { t } = useLanguage();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async () => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const FORMSPREE_ENDPOINT = 'YOUR_FORMSPREE_ENDPOINT_HERE';

      await new Promise(resolve => setTimeout(resolve, 1500));

      /* Uncomment this when you have a FormSpree endpoint:
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Form submission failed');
      */

      setSubmitStatus('success');
      reset();
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" background="light" size="large">
      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <h2 className={styles.contactTitle}>{t.contact.title}</h2>
          <p className={styles.contactDescription}>{t.contact.description}</p>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <h4>{t.contact.emailLabel}</h4>
              <a href={`mailto:${ORG_INFO.email}`}>{ORG_INFO.email}</a>
            </div>
            <div className={styles.contactItem}>
              <h4>{t.contact.addressLabel}</h4>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ORG_INFO.address)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {ORG_INFO.address}
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                {t.contact.nameLabel} <span className={styles.required}>{t.contact.required}</span>
              </label>
              <input
                type="text"
                id="name"
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                {...register('name', {
                  required: t.contact.nameRequired,
                  minLength: { value: 2, message: t.contact.nameMinLength }
                })}
                aria-invalid={errors.name ? 'true' : 'false'}
              />
              {errors.name && (
                <span className={styles.errorMessage} role="alert">{errors.name.message}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                {t.contact.emailFieldLabel} <span className={styles.required}>{t.contact.required}</span>
              </label>
              <input
                type="email"
                id="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                {...register('email', {
                  required: t.contact.emailRequired,
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: t.contact.emailInvalid
                  }
                })}
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {errors.email && (
                <span className={styles.errorMessage} role="alert">{errors.email.message}</span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                {t.contact.messageLabel} <span className={styles.required}>{t.contact.required}</span>
              </label>
              <textarea
                id="message"
                rows="5"
                className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                {...register('message', {
                  required: t.contact.messageRequired,
                  minLength: { value: 10, message: t.contact.messageMinLength }
                })}
                aria-invalid={errors.message ? 'true' : 'false'}
              />
              {errors.message && (
                <span className={styles.errorMessage} role="alert">{errors.message.message}</span>
              )}
            </div>

            <Button
              type="submit"
              variant="accent"
              size="large"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting ? t.contact.sending : t.contact.sendMessage}
            </Button>

            {submitStatus === 'success' && (
              <div className={styles.successMessage} role="status">{t.contact.successMessage}</div>
            )}
            {submitStatus === 'error' && (
              <div className={styles.errorMessageBox} role="alert">{t.contact.errorMessage}</div>
            )}
          </form>
        </div>
      </div>
    </Section>
  );
};

export default ContactForm;
