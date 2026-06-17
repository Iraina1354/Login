import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Partners from './components/Partners';
import SpecialOffer from './components/SpecialOffer';
import HeadacheSection from './components/HeadacheSection';
import Benefits from './components/Benefits';
import styles from './App.module.css';

function App() {
  return (
    <div className={styles.app}>
      <Header />
      <Hero />
      <Partners />
      <SpecialOffer />
      <HeadacheSection />
      <Benefits />
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <span>© 2026 Unicorn Staffing Agency — built for educators</span>
          <div className={styles.footerLinks}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;