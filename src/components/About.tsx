'use client';

import React from 'react';
import styles from './About.module.css';
import { motion } from 'framer-motion';
import { Code, Users, Zap, FileText } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className={`section-padding ${styles.about}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>About <span className="gradient-text">Me</span></h2>
        
        <div className={styles.grid}>
          <motion.div 
            className={styles.text}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              I am a results-driven <strong>Solutions Engineer</strong> specializing in bridging the gap between intricate technical architectures and high-level business objectives. With a deep foundation in workflow automation and API integrations, I empower enterprise clients—including global leaders like Tata Motors, Bata, and Eveready—to streamline complex operations through data-driven solutions.
            </p>
            <p>
              My expertise spans the entire project lifecycle, from designing high-impact Proof of Concepts (POCs) in pre-sales to architecting and deploying scalable <strong>BPMN/DMN workflows</strong>. I pride myself on being a technical translator who can transform ambiguous business requirements into robust System Design Documentation (SDD).
            </p>
            <p>
              Currently, I am focused on optimizing global workflows and professional services at <strong>OLOID</strong>, where I continue to drive innovation through strategic automation and cross-platform integration.
            </p>
          </motion.div>
          
          <div className={styles.stats}>
            <motion.div 
              className={`glass-card ${styles.statCard}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className={styles.icon}><FileText size={24} /></div>
              <h3>Technical Architecture</h3>
              <p>Designing robust SDD and integration frameworks for enterprise scale.</p>
            </motion.div>
            <motion.div 
              className={`glass-card ${styles.statCard}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className={styles.icon}><Zap size={24} /></div>
              <h3>Workflow Automation</h3>
              <p>Expertise in BPMN, DMN, and n8n to eliminate operational friction.</p>
            </motion.div>
            <motion.div 
              className={`glass-card ${styles.statCard}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className={styles.icon}><Users size={24} /></div>
              <h3>Strategic Success</h3>
              <p>Bridging the gap between technical possibility and business value.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
