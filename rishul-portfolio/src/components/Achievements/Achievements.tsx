import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../../data/portfolioData';
import { FaTrophy, FaAward, FaMedal, FaStar } from 'react-icons/fa';
import styles from './Achievements.module.css';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [flippedCard, setFlippedCard] = useState<number | null>(null);

  const getIcon = (index: number) => {
    const icons = [FaTrophy, FaAward, FaMedal, FaStar];
    return icons[index % icons.length];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      rotateY: -90,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="achievements" className={styles.achievements} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Achievements & Awards
        </motion.h2>

        <motion.div
          className={styles.achievementsGrid}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {achievements.map((achievement, index) => {
            const Icon = getIcon(index);
            return (
              <motion.div
                key={index}
                className={styles.cardWrapper}
                variants={cardVariants}
                onMouseEnter={() => setFlippedCard(index)}
                onMouseLeave={() => setFlippedCard(null)}
                style={{ perspective: '1000px' }}
              >
                <div
                  className={`${styles.card} ${flippedCard === index ? styles.flipped : ''}`}
                >
                  <div className={styles.cardFront}>
                    <div className={styles.iconWrapper}>
                      <Icon />
                    </div>
                    <h3 className={styles.title}>{achievement.title}</h3>
                    {achievement.year && (
                      <span className={styles.year}>{achievement.year}</span>
                    )}
                  </div>
                  <div className={styles.cardBack}>
                    <p className={styles.description}>{achievement.description}</p>
                    <div className={styles.glowEffect}></div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;

