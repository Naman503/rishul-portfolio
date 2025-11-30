import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { experience } from '../../data/portfolioData';
import ExperienceCard from './ExperienceCard';
import styles from './Experience.module.css';

const Experience = () => {
  const ref = useRef(null);
  // Lower threshold for mobile devices to trigger earlier
  const isInView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <section id="experience" className={styles.experience} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          Professional Experience
        </motion.h2>

        <div className={styles.timeline}>
          <div className={styles.timelineLine}></div>
          <div className={styles.experienceList}>
            {experience.map((exp, index) => (
              <ExperienceCard
                key={index}
                experience={exp}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
