'use client';

import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';
import { motion } from 'framer-motion';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={`container ${styles.headerContainer}`}>
        <div className={styles.logo}>
          <span className="gradient-text">SM Zahar</span>
        </div>
        <nav className={styles.nav}>
          <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#experience">Journey</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#portfolio">Projects</a></li>
            <li><a href="#certifications">Certificates</a></li>
            <li><a href="#contact" className="btn btn-outline">Hire Me</a></li>
          </ul>
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;
