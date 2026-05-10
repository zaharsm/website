'use client';

import React from 'react';
import styles from './Skills.module.css';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: "Solutions Engineering",
      skills: ["BPMN & DMN", "Workflow Automation", "n8n", "Node-RED", "API Integrations", "RFID"]
    },
    {
      title: "Full Stack Development",
      skills: ["React.js", "Node.js", "Python", "Next.js", "JavaScript (ES6+)", "REST APIs"]
    },
    {
      title: "Architecture & Strategy",
      skills: ["System Design (SDD)", "Technical Project Mgmt", "Proof of Concept (POC)", "Workflow Strategy", "Solution Recommendation"]
    },
    {
      title: "Data & Business Tools",
      skills: ["MySQL", "Advanced Excel", "AWS Cloud Essentials", "Agile Methodologies", "Git & GitHub"]
    }
  ];

  return (
    <section id="skills" className={`section-padding ${styles.skills}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Expertise & <span className="gradient-text">Skills</span></h2>
        <div className={styles.grid}>
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={idx}
              className={`glass-card ${styles.skillCard}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <h3>{category.title}</h3>
              <div className={styles.skillList}>
                {category.skills.map((skill, sIdx) => (
                  <span key={sIdx} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
