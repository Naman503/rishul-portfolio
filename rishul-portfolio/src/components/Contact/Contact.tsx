import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, references } from '../../data/portfolioData';
import { FaEnvelope, FaPhone, FaLinkedin, FaCopy, FaCheck, FaFilePdf, FaExternalLinkAlt } from 'react-icons/fa';
import styles from './Contact.module.css';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="contact" className={styles.contact} ref={ref}>
      <div className={styles.container}>
        <motion.div
          className={styles.headerSection}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <motion.h2
            className={styles.sectionTitle}
          >
            Get In Touch
          </motion.h2>
          <p className={styles.sectionSubtitle}>
            Let's connect and discuss how we can work together
          </p>
        </motion.div>

        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className={styles.contactSection}>
            <div className={styles.contactGrid}>
              <motion.div
                className={styles.contactCard}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconWrapper}>
                    <FaEnvelope />
                  </div>
                  <button
                    className={styles.copyButton}
                    onClick={() => copyToClipboard(personalInfo.email, 'email')}
                    aria-label="Copy email"
                  >
                    {copiedField === 'email' ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
                <div className={styles.contactInfo}>
                  <h4>Email</h4>
                  <a href={`mailto:${personalInfo.email}`} className={styles.contactLink}>
                    {personalInfo.email}
                  </a>
                </div>
              </motion.div>

              <motion.div
                className={styles.contactCard}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconWrapper}>
                    <FaPhone />
                  </div>
                  <button
                    className={styles.copyButton}
                    onClick={() => copyToClipboard(personalInfo.phone, 'phone')}
                    aria-label="Copy phone"
                  >
                    {copiedField === 'phone' ? <FaCheck /> : <FaCopy />}
                  </button>
                </div>
                <div className={styles.contactInfo}>
                  <h4>Phone</h4>
                  <a href={`tel:${personalInfo.phone}`} className={styles.contactLink}>
                    {personalInfo.phone}
                  </a>
                </div>
              </motion.div>

              <motion.a
                href={`https://${personalInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactCard}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -3 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.cardTop}>
                  <div className={styles.iconWrapper}>
                    <FaLinkedin />
                  </div>
                  <FaExternalLinkAlt className={styles.externalIcon} />
                </div>
                <div className={styles.contactInfo}>
                  <h4>LinkedIn</h4>
                  <p>Connect with me on LinkedIn</p>
                </div>
              </motion.a>
            </div>
          </div>

          <div className={styles.referencesSection}>
            <h3 className={styles.subsectionTitle}>References & Recommendations</h3>
            <div className={styles.referencesGrid}>
              {references.map((ref, index) => (
                <motion.div
                  key={index}
                  className={styles.referenceCard}
                  variants={itemVariants}
                  whileHover={{ scale: 1.02, y: -3 }}
                >
                  <div className={styles.referenceHeader}>
                    <div className={styles.referenceIcon}>
                      <FaFilePdf />
                    </div>
                    <div>
                      <h4 className={styles.referenceName}>{ref.name}</h4>
                      <p className={styles.referencePosition}>{ref.position}</p>
                      <p className={styles.referenceCompany}>{ref.company}</p>
                    </div>
                  </div>
                  <a href={`tel:${ref.phone}`} className={styles.referencePhone}>
                    <FaPhone /> {ref.phone}
                  </a>
                  {ref.recommendationLink && (
                    <a
                      href={ref.recommendationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.recommendationLink}
                    >
                      <FaFilePdf />
                      <span>View Recommendation Letter</span>
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
