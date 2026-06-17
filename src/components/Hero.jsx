import React from 'react';
import styles from './Hero.module.css';
import { UnicornIcon } from './Icons';

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <div className={styles.heroTitleWrapper}>
          <h1 className={styles.heroTitle}>
            The Unicorn <br className={styles.breakMobile} />Staffing Agency
          </h1>
          <UnicornIcon />
        </div>
        <p className={styles.heroDescription}>
          We connect online entrepreneurs with exceptional software staff that wins the “unicorn” talent that’s hard to find. Our exceptional staff are trained professionals and highly skilled, trustworthy, and ready to make an immediate impact.
        </p>
        <div className={styles.heroButtons}>
          <a href="#" className={styles.btnOrange}>📞 Book a free discovery call</a>
          <a href="#" className={styles.btnOutline}>Learn more about our services →</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;