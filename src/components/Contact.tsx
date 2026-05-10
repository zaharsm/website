'use client';

import React from 'react';
import styles from './Contact.module.css';
import { Mail, Linkedin, Github, Download, Send, Phone } from 'lucide-react';
import { PROFILE } from '@/config/profile';

const Contact = () => {
  return (
    <section id="contact" className={`section-padding ${styles.contact}`}>
      <div className="container">
        <div className={`glass-card ${styles.contactCard}`}>
          <div className={styles.content}>
            <h2 className={styles.title}>Let's <span className="gradient-text">Connect</span></h2>
            <p className={styles.description}>
              Whether you have a project in mind, want to discuss workflow automation, or just want to say hi, my inbox is always open.
            </p>
            
            <div className={styles.ctaGroup}>
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                <Send size={18} /> Send Message
              </a>
              <a href={PROFILE.resume} download className="btn btn-outline">
                <Download size={18} /> Download Resume
              </a>
            </div>

            <div className={styles.socials}>
              <a 
                href={PROFILE.linkedin} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.socialLink}
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={24} aria-hidden="true" />
              </a>
              <a 
                href={PROFILE.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={styles.socialLink}
                aria-label="GitHub Profile"
              >
                <Github size={24} aria-hidden="true" />
              </a>
              <a 
                href={`tel:${PROFILE.phone}`} 
                className={styles.socialLink}
                aria-label="Phone Call"
              >
                <Phone size={24} aria-hidden="true" />
              </a>
              <a 
                href={`mailto:${PROFILE.email}`} 
                className={styles.socialLink}
                aria-label="Email Address"
              >
                <Mail size={24} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
