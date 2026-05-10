'use client';

import React from 'react';
import styles from './Certifications.module.css';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Complete Full Stack Web Development Bootcamp",
      issuer: "Udemy / App Brewery",
      icon: <Award size={24} />
    },
    {
      title: "MySQL Database Certification",
      issuer: "Professional Development",
      icon: <Award size={24} />
    },
    {
      title: "Microsoft Excel Certified",
      issuer: "Microsoft",
      icon: <Award size={24} />
    },
    {
      title: "AWS Cloud Technical Essentials",
      issuer: "Amazon Web Services (AWS)",
      icon: <Award size={24} />
    },
    {
      title: "n8n Workflow Automation Specialist",
      issuer: "n8n.io",
      icon: <Award size={24} />
    },
    {
      title: "AWS Bedrock - Generative AI Services",
      issuer: "Amazon Web Services (AWS)",
      icon: <Award size={24} />
    }
  ];

  return (
    <section id="certifications" className={`section-padding ${styles.certifications}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Honors & <span className="gradient-text">Certifications</span></h2>
        <div className={styles.grid}>
          {certifications.map((cert, index) => (
            <motion.div 
              key={index}
              className={`glass-card ${styles.certCard}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.certHeader}>
                <div className={styles.icon}>{cert.icon}</div>
                <div className={styles.badge}><CheckCircle size={14} /> Verified</div>
              </div>
              <h3>{cert.title}</h3>
              <p className={styles.issuer}>{cert.issuer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
