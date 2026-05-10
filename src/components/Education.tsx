'use client';

import React from 'react';
import styles from './Education.module.css';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className={`section-padding ${styles.education}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Academic <span className="gradient-text">Background</span></h2>
        <div className={styles.content}>
          <motion.div 
            className={`glass-card ${styles.eduCard}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.iconWrapper}>
              <GraduationCap size={32} />
            </div>
            <div className={styles.details}>
              <h3>Bachelor of Engineering (B.E.)</h3>
              <h4 className="gradient-text">Mechanical Engineering</h4>
              <p>RNS Institute of Technology (VTU)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
