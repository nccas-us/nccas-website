import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import Modal from '../ui/Modal';
import { galleryEvents } from '../../assets/data/galleryImages';
import styles from '../../styles/Gallery.module.css';

const Gallery = () => {
  // { eventIndex, imageIndex } of the photo open in the modal, or null
  const [selected, setSelected] = useState(null);
  const { t, language } = useLanguage();

  const selectedImages = selected ? galleryEvents[selected.eventIndex].images : [];

  const openModal = (eventIndex, imageIndex) => {
    setSelected({ eventIndex, imageIndex });
  };

  const closeModal = () => {
    setSelected(null);
  };

  const goToPrevious = () => {
    setSelected((prev) => ({
      ...prev,
      imageIndex: prev.imageIndex === 0 ? selectedImages.length - 1 : prev.imageIndex - 1
    }));
  };

  const goToNext = () => {
    setSelected((prev) => ({
      ...prev,
      imageIndex: prev.imageIndex === selectedImages.length - 1 ? 0 : prev.imageIndex + 1
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    }
  };

  const selectedImage = selected ? selectedImages[selected.imageIndex] : null;

  return (
    <Section id="gallery" background="white" size="large">
      <div className={styles.galleryHeader}>
        <h2 className={styles.galleryTitle}>{t.gallery.title}</h2>
        <p className={styles.galleryDescription}>{t.gallery.description}</p>
      </div>

      {galleryEvents.map((event, eventIndex) => (
        <div key={event.id} className={styles.eventGroup}>
          <div className={styles.eventHeader}>
            <h3 className={styles.eventTitle}>{event.title[language]}</h3>
            <p className={styles.eventDate}>{event.date[language]}</p>
          </div>

          <div className={styles.galleryGrid}>
            {event.images.map((image, imageIndex) => (
              <div
                key={image.id}
                className={styles.galleryItem}
                onClick={() => openModal(eventIndex, imageIndex)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openModal(eventIndex, imageIndex)}
                aria-label={`View ${image.caption[language]}`}
              >
                <img
                  src={image.src}
                  alt={image.caption[language]}
                  className={styles.galleryImage}
                  loading="lazy"
                />
                <div className={styles.galleryOverlay}>
                  <p className={styles.galleryCaption}>{image.caption[language]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {selectedImage && (
        <Modal isOpen={true} onClose={closeModal}>
          <div className={styles.modalImageContainer} onKeyDown={handleKeyDown}>
            <button
              className={styles.navButton + ' ' + styles.prevButton}
              onClick={goToPrevious}
              aria-label={t.gallery.prevImage}
            >
              ‹
            </button>

            <div className={styles.imageWrapper}>
              <img
                src={selectedImage.src}
                alt={selectedImage.caption[language]}
                className={styles.modalImage}
              />
              <p className={styles.modalCaption}>
                {selectedImage.caption[language]}
              </p>
              <p className={styles.imageCounter}>
                {galleryEvents[selected.eventIndex].title[language]} · {selected.imageIndex + 1} / {selectedImages.length}
              </p>
            </div>

            <button
              className={styles.navButton + ' ' + styles.nextButton}
              onClick={goToNext}
              aria-label={t.gallery.nextImage}
            >
              ›
            </button>
          </div>
        </Modal>
      )}
    </Section>
  );
};

export default Gallery;
