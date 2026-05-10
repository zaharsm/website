'use client';

import React from 'react';
import styles from './Portfolio.module.css';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, Cpu, Settings } from 'lucide-react';
import Image from 'next/image';

const Portfolio = () => {
  const shouldReduceMotion = useReducedMotion();

  const projects = [
    {
      id: "workflow-automation",
      title: "Enterprise Workflow Automation",
      category: "actyv.ai®",
      desc: "Designed and deployed complex BPMN/DMN workflows for global brands including Tata Motors, Bata, and Eveready.",
      icon: <Settings size={24} />,
      image: "/images/workflow.png"
    },
    {
      id: "integration-hub",
      title: "Global Integration Hub",
      category: "Solutions Engineering",
      desc: "Managed end-to-end API integration lifecycles and authored comprehensive SDD documentation for enterprise stakeholders.",
      icon: <Cpu size={24} />,
      image: "/images/integration.png"
    },
    {
      id: "success-engine",
      title: "Success Optimization Engine",
      category: "Customer Success",
      desc: "Diagnosed and optimized operational bottlenecks for major clients like JK Tyres and Perfetti to drive client delight.",
      icon: <ExternalLink size={24} />,
      image: "/images/diagnostic.png"
    },
    {
      id: "iam-portal",
      title: "Identity Governance Portal",
      category: "OLOID",
      desc: "Architecting secure, frictionless physical identity and access management (IAM) solutions for global enterprise scale.",
      icon: <Github size={24} />,
      image: "/images/iam.png"
    },
    {
      id: "middleware-hub",
      title: "Low-Code Middleware Hub",
      category: "Automation",
      desc: "Bridging legacy systems with modern cloud APIs using n8n and Node-RED for seamless data orchestration.",
      icon: <Settings size={24} />,
      image: "/images/middleware.png"
    },
    {
      id: "poc-framework",
      title: "Enterprise POC Framework",
      category: "Pre-Sales",
      desc: "Developing high-impact Proof of Concepts (POCs) that translate complex technical requirements into business value.",
      icon: <Cpu size={24} />,
      image: "/images/poc.png"
    }
  ];

  return (
    <section id="portfolio" className={`section-padding ${styles.portfolio}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Featured <span className="gradient-text">Projects</span></h2>
        
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              className={`glass-card ${styles.projectCard}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.imageWrapper}>
                <div className={styles.imageInner}>
                  <Image 
                    src={project.image} 
                    alt={project.title} 
                    fill 
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
                <div className={styles.overlay}>
                  <div className={styles.iconCircle}>{project.icon}</div>
                </div>
              </div>
              <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
