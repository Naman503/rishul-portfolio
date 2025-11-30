import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaLinkedin, FaFilePdf } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolioData';
import ThreeScene from './ThreeScene';
import styles from './Hero.module.css';

const Hero = () => {
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openResume = () => {
    setShowPdfViewer(true);
    document.body.style.overflow = 'hidden';
  };

  const closePdfViewer = () => {
    setShowPdfViewer(false);
    document.body.style.overflow = 'unset';
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/CV_Mr. Rishul_Bhasin-15.pdf';
    link.download = 'Rishul_Bhasin_Resume.pdf';
    link.click();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <>
      <section id="hero" className={styles.hero} aria-label="Hero section">
        <div className={styles.backgroundPattern}></div>
        <ThreeScene />
        <div className={styles.heroContent}>
          <motion.div
            className={styles.container}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <div className={styles.heroGrid}>
              <div className={styles.heroText}>
                <motion.h1
                  className={styles.name}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  aria-label="Name"
                >
                  {personalInfo.name}
                </motion.h1>

                <motion.div
                  className={styles.titleContainer}
                  variants={itemVariants}
                >
                  <h2 className={styles.title}>
                    {personalInfo.title}
                  </h2>
                </motion.div>

                <motion.div
                  className={styles.contactInfo}
                  variants={itemVariants}
                >
                  <motion.a
                    href={`mailto:${personalInfo.email}`}
                    className={styles.contactItem}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaEnvelope />
                    <span>{personalInfo.email}</span>
                  </motion.a>

                  <motion.a
                    href={`tel:${personalInfo.phone}`}
                    className={styles.contactItem}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaPhone />
                    <span>{personalInfo.phone}</span>
                  </motion.a>

                  <motion.a
                    href={`https://${personalInfo.linkedin}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactItem}
                    whileHover={{ scale: 1.05, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaLinkedin />
                    <span>LinkedIn</span>
                  </motion.a>
                </motion.div>

                <motion.div
                  className={styles.ctaButtons}
                  variants={itemVariants}
                >
                  <motion.button
                    className={styles.ctaButton}
                    onClick={scrollToAbout}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Learn More
                  </motion.button>
                  <motion.button
                    className={styles.resumeButton}
                    onClick={openResume}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <FaFilePdf />
                    <span>View Resume</span>
                  </motion.button>
                </motion.div>
              </div>

              <motion.div
                className={styles.heroImage}
                variants={itemVariants}
              >
                <div className={styles.imageWrapper}>
                  <img 
                    src="/Rishul_Photo.jpg" 
                    alt="Rishul Bhasin" 
                    className={styles.profileImage}
                  />
                  <div className={styles.imageGlow}></div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {showPdfViewer && (
        <div className={styles.pdfViewerOverlay} onClick={closePdfViewer}>
          <div className={styles.pdfViewerContainer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.pdfViewerHeader}>
              <h3>Resume - Rishul Bhasin</h3>
              <div className={styles.pdfViewerActions}>
                <button onClick={downloadResume} className={styles.downloadButton}>
                  <FaFilePdf />
                  Download
                </button>
                <button onClick={closePdfViewer} className={styles.closeButton}>
                  ×
                </button>
              </div>
            </div>
            <iframe
              src="/CV_Mr. Rishul_Bhasin-15.pdf"
              className={styles.pdfViewer}
              title="Resume PDF"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Hero;
