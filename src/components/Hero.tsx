'use client';

import React from 'react';
import styles from './Hero.module.css';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '@/config/profile';

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <motion.div 
          className={styles.content}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: -50 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className={styles.subtitle}>{PROFILE.role}</h2>
          <h1 className={styles.title}>
            Architecting <span className="gradient-text">Seamless</span> <br /> 
            Digital Experiences.
          </h1>
          <p className={styles.description}>
            I bridge the gap between complex technical challenges and business goals. 
            Currently optimizing global workflows at <span className="gradient-text">OLOID</span>.
          </p>
          <div className={styles.actions}>
            <a href="#portfolio" className="btn btn-primary">View Projects</a>
            <a href={PROFILE.resume} download className="btn btn-outline">Download CV</a>
          </div>
        </motion.div>
        
        <motion.div 
          className={styles.visual}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className={styles.glowCircle}></div>
          <div className={styles.floatingCard}>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>Workflow Automation</span>
            </div>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>API Integrations</span>
            </div>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>End-to-End Deployment</span>
            </div>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>Pre-sales & Post-sales</span>
            </div>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>Account Management</span>
            </div>
            <div className={styles.cardItem}>
              <div className={styles.dot}></div>
              <span>Customer Success</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
