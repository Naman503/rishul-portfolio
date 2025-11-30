import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { education } from '../../data/portfolioData';
import { FaGraduationCap } from 'react-icons/fa';
import styles from './Education.module.css';

const Education = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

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
    hidden: { y: 50, opacity: 0, rotateX: -15 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <section id="education" className={styles.education} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Education & Certifications
        </motion.h2>

        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <div className={styles.grid}>
            {education.map((edu, index) => (
              <motion.div
                key={index}
                className={styles.card}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  z: 50
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className={styles.cardFront}>
                  <div className={styles.icon}>
                    <FaGraduationCap />
                  </div>
                  <h4 className={styles.degree}>{edu.degree}</h4>
                  <p className={styles.institution}>{edu.institution}</p>
                  <span className={styles.year}>{edu.year}</span>
                  {edu.details && (
                    <p className={styles.details}>{edu.details}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
