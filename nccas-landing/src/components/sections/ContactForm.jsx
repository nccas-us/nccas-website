import { useState } from 'react';
import { useForm } from 'react-hook-form';
import Section from '../ui/Section';
import Button from '../ui/Button';
import { ORG_INFO } from '../../utils/constants';
import styles from '../../styles/ContactForm.module.css';

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // Replace with your actual FormSpree endpoint
      // Sign up at https://formspree.io/ and get your form endpoint
      const FORMSPREE_ENDPOINT = 'YOUR_FORMSPREE_ENDPOINT_HERE';

      // For demo purposes, simulate form submission
      // Remove this setTimeout and uncomment the fetch when you have a FormSpree endpoint
      await new Promise(resolve => setTimeout(resolve, 1500));

      /* Uncomment this when you have a FormSpree endpoint:
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Form submission failed');
      }
      */

      setSubmitStatus('success');
      reset();

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');

      // Clear error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section id="contact" background="light" size="large">
      <div className={styles.contactContainer}>
        <div className={styles.contactInfo}>
          <h2 className={styles.contactTitle}>Get in Touch</h2>
          <p className={styles.contactDescription}>
            Have questions or want to get involved? We'd love to hear from you!
            Fill out the form and we'll get back to you as soon as possible.
          </p>

          <div className={styles.contactDetails}>
            <div className={styles.contactItem}>
              <h4>Email</h4>
              <a href={`mailto:${ORG_INFO.email}`}>{ORG_INFO.email}</a>
            </div>
            <div className={styles.contactItem}>
              <h4>Phone</h4>
              <a href={`tel:${ORG_INFO.phone.replace(/\D/g, '')}`}>{ORG_INFO.phone}</a>
            </div>
            <div className={styles.contactItem}>
              <h4>Location</h4>
              <p>{ORG_INFO.location}</p>
            </div>
          </div>
        </div>

        <div className={styles.formWrapper}>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            {/* Name Field */}
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Name <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="name"
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' }
                })}
                aria-invalid={errors.name ? 'true' : 'false'}
              />
              {errors.name && (
                <span className={styles.errorMessage} role="alert">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Email Field */}
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email <span className={styles.required}>*</span>
              </label>
              <input
                type="email"
                id="email"
                className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                {...register('email', {
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {errors.email && (
                <span className={styles.errorMessage} role="alert">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Phone Field */}
            <div className={styles.formGroup}>
              <label htmlFor="phone" className={styles.label}>
                Phone (optional)
              </label>
              <input
                type="tel"
                id="phone"
                className={styles.input}
                {...register('phone')}
              />
            </div>

            {/* Message Field */}
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                Message <span className={styles.required}>*</span>
              </label>
              <textarea
                id="message"
                rows="5"
                className={`${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                {...register('message', {
                  required: 'Message is required',
                  minLength: { value: 10, message: 'Message must be at least 10 characters' }
                })}
                aria-invalid={errors.message ? 'true' : 'false'}
              />
              {errors.message && (
                <span className={styles.errorMessage} role="alert">
                  {errors.message.message}
                </span>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="accent"
              size="large"
              disabled={isSubmitting}
              className={styles.submitButton}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className={styles.successMessage} role="status">
                Thank you for your message! We'll get back to you soon.
              </div>
            )}

            {submitStatus === 'error' && (
              <div className={styles.errorMessageBox} role="alert">
                There was an error sending your message. Please try again or email us directly.
              </div>
            )}
          </form>
        </div>
      </div>
    </Section>
  );
};

export default ContactForm;
