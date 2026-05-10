import React from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Education from '@/components/Education';
import Portfolio from '@/components/Portfolio';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import DigitalTwin from '@/components/DigitalTwin';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Portfolio />
      <Certifications />
      <Contact />
      <DigitalTwin />
      <Footer />
    </main>
  );
}
