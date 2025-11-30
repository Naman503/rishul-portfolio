import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { professionalSummary } from '../../data/portfolioData';
import styles from './About.module.css';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className={styles.about} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Professional Summary
        </motion.h2>

        <motion.div
          className={styles.content}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <motion.div
            className={styles.summaryCard}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.02,
              rotateY: 5,
              rotateX: 5
            }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.iconWrapper}>
              <div className={styles.icon}>👔</div>
            </div>
            <p className={styles.summaryText}>{professionalSummary.text}</p>
          </motion.div>

          <motion.div
            className={styles.statsGrid}
            variants={itemVariants}
          >
            <motion.div
              className={styles.statCard}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={styles.statNumber}>5+</div>
              <div className={styles.statLabel}>Years Experience</div>
            </motion.div>

            <motion.div
              className={styles.statCard}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={styles.statNumber}>₹500+</div>
              <div className={styles.statLabel}>Crore Raised</div>
            </motion.div>

            <motion.div
              className={styles.statCard}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={styles.statNumber}>AIR 15</div>
              <div className={styles.statLabel}>CS Foundation</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

