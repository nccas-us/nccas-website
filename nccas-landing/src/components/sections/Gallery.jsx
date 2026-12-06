import { useState } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';
import Section from '../ui/Section';
import Modal from '../ui/Modal';
import { galleryImages } from '../../assets/data/galleryImages';
import styles from '../../styles/Gallery.module.css';

const Gallery = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t, language } = useLanguage();

  const openModal = (index) => {
    setSelectedImageIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImageIndex(null);
  };

  const goToPrevious = () => {
    setSelectedImageIndex((prevIndex) =>
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setSelectedImageIndex((prevIndex) =>
      prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    }
  };

  return (
    <Section id="gallery" background="white" size="large">
      <div className={styles.galleryHeader}>
        <h2 className={styles.galleryTitle}>{t.gallery.title}</h2>
        <p className={styles.galleryDescription}>{t.gallery.description}</p>
      </div>

      <div className={styles.galleryGrid}>
        {galleryImages.map((image, index) => (
          <div
            key={image.id}
            className={styles.galleryItem}
            onClick={() => openModal(index)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && openModal(index)}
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

      {isModalOpen && selectedImageIndex !== null && (
        <Modal isOpen={isModalOpen} onClose={closeModal}>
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
                src={galleryImages[selectedImageIndex].src}
                alt={galleryImages[selectedImageIndex].caption[language]}
                className={styles.modalImage}
              />
              <p className={styles.modalCaption}>
                {galleryImages[selectedImageIndex].caption[language]}
              </p>
              <p className={styles.imageCounter}>
                {selectedImageIndex + 1} / {galleryImages.length}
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
