'use client';

import React from 'react';
import styles from './Experience.module.css';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: "OLOID",
      role: "Solutions Engineer - Professional Services",
      period: "Nov 2024 - Present",
      desc: "Managing global clients, creating workflows, handling integration projects, and developing SDD documentation."
    },
    {
      company: "actyv.ai®",
      role: "Associate Solutions Engineer - Customer Success",
      period: "Oct 2022 - Nov 2024",
      desc: "Designed, developed, and deployed BPMN/DMN workflows. Facilitated deployments resulting in client delight."
    },
    {
      company: "Unacademy",
      role: "Senior Business Development Executive",
      period: "June 2020 - May 2022",
      desc: "Focused on enterprise products and client relationship management."
    },
    {
      company: "BYJU'S",
      role: "Business Development Associate",
      period: "Jan 2020 - May 2020",
      desc: "Engaged in business development and customer acquisition."
    }
  ];

  return (
    <section id="experience" className={`section-padding ${styles.experience}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Career <span className="gradient-text">Journey</span></h2>
        
        <div className={styles.timeline}>
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              className={styles.timelineItem}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className={styles.dot}></div>
              <div className={`glass-card ${styles.card}`}>
                <span className={styles.period}>{exp.period}</span>
                <h3>{exp.role}</h3>
                <h4 className="gradient-text">{exp.company}</h4>
                <p>{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
