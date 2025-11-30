import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { experience, skills } from '../../data/portfolioData';
import { FaBriefcase, FaCode, FaShieldAlt, FaBalanceScale, FaChartLine } from 'react-icons/fa';
import styles from './ExperienceSkills.module.css';

const ExperienceSkills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [activeTab, setActiveTab] = useState<'experience' | 'skills'>('experience');
  const [expandedExperience, setExpandedExperience] = useState<number | null>(null);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Core':
        return <FaShieldAlt />;
      case 'Legal':
        return <FaBalanceScale />;
      case 'Compliance':
        return <FaShieldAlt />;
      case 'Finance':
        return <FaChartLine />;
      case 'Governance':
        return <FaCode />;
      default:
        return <FaCode />;
    }
  };

  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <section id="experience-skills" className={styles.experienceSkills} ref={ref}>
      <div className={styles.container}>
        <motion.h2
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Experience & Skills
        </motion.h2>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'experience' ? styles.active : ''}`}
            onClick={() => setActiveTab('experience')}
          >
            <FaBriefcase />
            Experience
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'skills' ? styles.active : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            <FaCode />
            Skills
          </button>
        </div>

        <div className={styles.content}>
          {activeTab === 'experience' && (
            <motion.div
              className={styles.experienceContent}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.timeline}>
                <div className={styles.timelineLine}></div>
                <div className={styles.experienceList}>
                  {experience.map((exp, index) => (
                    <motion.div
                      key={index}
                      className={styles.experienceCard}
                      initial={{ opacity: 0, x: -100 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setExpandedExperience(expandedExperience === index ? null : index)}
                    >
                      <div className={styles.experienceCardMarker}></div>
                      <div className={styles.experienceCardContent}>
                        <div className={styles.cardHeader}>
                          <div className={styles.iconWrapper}>
                            <FaBriefcase />
                          </div>
                          <div className={styles.cardHeaderContent}>
                            <h3 className={styles.position}>{exp.position}</h3>
                            <h4 className={styles.company}>{exp.company}</h4>
                            <span className={styles.duration}>{exp.duration}</span>
                          </div>
                        </div>
                        {expandedExperience === index && (
                          <motion.ul
                            className={styles.responsibilities}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            transition={{ duration: 0.3 }}
                          >
                            {exp.responsibilities.map((responsibility, idx) => (
                              <li key={idx} className={styles.responsibility}>
                                {responsibility}
                              </li>
                            ))}
                          </motion.ul>
                        )}
                        {expandedExperience !== index && (
                          <div className={styles.expandHint}>
                            Click to view responsibilities ({exp.responsibilities.length})
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'skills' && (
            <motion.div
              className={styles.skillsContent}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className={styles.categories}>
                {categories.map((category) => {
                  const categorySkills = skills.filter(skill => skill.category === category);
                  return (
                    <motion.div
                      key={category}
                      className={styles.categorySection}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: categories.indexOf(category) * 0.1 }}
                    >
                      <div className={styles.categoryHeader}>
                        <div className={styles.categoryIcon}>
                          {getCategoryIcon(category)}
                        </div>
                        <h3 className={styles.categoryTitle}>{category}</h3>
                      </div>
                      <div className={styles.skillsGrid}>
                        {categorySkills.map((skill, index) => (
                          <motion.div
                            key={index}
                            className={styles.skillBadge}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: categories.indexOf(category) * 0.1 + index * 0.05 }}
                            whileHover={{ scale: 1.1, y: -3 }}
                          >
                            {skill.name}
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSkills;

