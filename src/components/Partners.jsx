import React from 'react';
import styles from './Partners.module.css';

function Partners() {
  const logos = [
    'webflow',
    'shopify',
    'bitcoin',
    'PayPal',
    'VISA',
    'GPay',
    'Apple',
    'Amazon pay'
  ];

  const getLogoClass = (logo) => {
    const classes = [styles.logoItem];
    if (logo === 'bitcoin') classes.push(styles.bitcoin);
    if (logo === 'PayPal') classes.push(styles.paypal);
    if (logo === 'VISA') classes.push(styles.visa);
    if (logo === 'GPay') classes.push(styles.gpay);
    if (logo === 'Apple') classes.push(styles.apple);
    if (logo === 'Amazon pay') classes.push(styles.amazon);
    return classes.join(' ');
  };

  return (
    <section className={styles.partners}>
      <div className={styles.partnersContent}>
        <p className={styles.partnersTitle}>Trusted by top online educators worldwide</p>
        <div className={styles.logosGrid}>
          {logos.map((logo) => (
            <span key={logo} className={getLogoClass(logo)}>
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Partners;