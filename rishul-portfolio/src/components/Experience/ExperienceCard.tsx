import { motion } from 'framer-motion';
import type { Experience } from '../../data/portfolioData';
import { FaBriefcase } from 'react-icons/fa';
import styles from './Experience.module.css';

interface ExperienceCardProps {
  experience: Experience;
  index: number;
  isInView: boolean;
}

const ExperienceCard = ({ experience, index, isInView }: ExperienceCardProps) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      x: -50,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        delay: index * 0.05 // Reduced delay significantly
      }
    }
  };

  return (
    <motion.div
      className={styles.experienceCard}
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'visible'} // Always show on mobile
      whileHover={{ 
        scale: 1.02,
        y: -5
      }}
    >
      <div className={styles.cardHeader}>
        <div className={styles.iconWrapper}>
          <FaBriefcase />
        </div>
        <div className={styles.cardHeaderContent}>
          <h3 className={styles.position}>{experience.position}</h3>
          <h4 className={styles.company}>{experience.company}</h4>
          <span className={styles.duration}>{experience.duration}</span>
        </div>
      </div>
      <ul className={styles.responsibilities}>
        {experience.responsibilities.map((responsibility, idx) => (
          <motion.li
            key={idx}
            className={styles.responsibility}
            initial={{ opacity: 0, x: -10 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 + idx * 0.02, duration: 0.3 }}
          >
            {responsibility}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ExperienceCard;
