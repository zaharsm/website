'use client';

import React from 'react';
import { PROFILE } from '@/config/profile';

const Footer = () => {
  return (
    <footer style={{ padding: '50px 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} {PROFILE.name}.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
