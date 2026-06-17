import React from 'react';
import styles from './Header.module.css';
import {
  PhoneIcon,
  EmailIcon,
  FacebookIcon,
  TwitterIcon,
  LinkedInIcon,
  YouTubeIcon,
} from './Icons';

function Header() {
  return (
    <header className={styles.header}>
      {/* Top Bar */}
      <div className={styles.topBar}>
        <div className={styles.topBarLeft}>
          <span className={styles.contactItem}>
            <PhoneIcon />
            +1 800 555 0199
          </span>
          <span className={styles.contactItem}>
            <EmailIcon />
            hello@unicornstaffing.com
          </span>
        </div>
        <div className={styles.topBarRight}>
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
          <a href="#" aria-label="Twitter"><TwitterIcon /></a>
          <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
          <a href="#" aria-label="YouTube"><YouTubeIcon /></a>
        </div>
      </div>

      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className={styles.navContent}>
          <div className={styles.logo}>🦄 Unicorn</div>
          <div className={styles.navLinks}>
            <a href="#">Home</a>
            <a href="#">About Us</a>
            <a href="#">Services</a>
            <a href="#" className={styles.navLinkSpecial}>The Special Offer</a>
            <a href="#">FAQs</a>
            <a href="#">Resources</a>
            <a href="#">Contact Us</a>
          </div>
          <a href="#" className={styles.joinBtn}>Join Us</a>
        </div>
      </nav>
    </header>
  );
}

export default Header;