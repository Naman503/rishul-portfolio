import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/portfolioData';
import styles from './Skills.module.css';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring' as const,
        stiffness: 100,
        damping: 10
      }
    }
  };

  return (
    <section id="skills" className={styles.skills} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills & Expertise
        </motion.h2>

        <div className={styles.skillsContainer}>
          <div className={styles.skillsCard}>
            <motion.div
              className={styles.skillsGrid}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'visible'}
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={`skill-${index}-${skill.name}`}
                  className={styles.skillBadge}
                  variants={itemVariants}
                  initial={false}
                  whileHover={{ 
                    scale: 1.1,
                    y: -3,
                    zIndex: 10
                  }}
                  onHoverStart={() => setHoveredSkill(skill.name)}
                  onHoverEnd={() => setHoveredSkill(null)}
                  style={{
                    boxShadow: hoveredSkill === skill.name
                      ? '0 0 30px rgba(59, 130, 246, 0.4)'
                      : '0 4px 6px rgba(0, 0, 0, 0.3)'
                  }}
                >
                  {skill.name}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
