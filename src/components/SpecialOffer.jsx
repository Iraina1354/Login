import React from 'react';
import styles from './SpecialOffer.module.css';

function SpecialOffer() {
  return (
    <section className={styles.specialOffer}>
      <div className={styles.specialContent}>
        <div className={styles.textColumn}>
          <span className={styles.badge}>✨ Special Offer</span>
          <h2 className={styles.title}>
            Our <span className={styles.highlight}>“50% Extra”</span> <br />Special Offer
          </h2>
          <p className={styles.description}>
            First time working with Unicorn Staffing? Get 50% extra hours in your first month at no extra cost! So you can explore our services without worrying about the budget. <span className={styles.limited}> (Limited Time Only)</span>
          </p>
          <a href="#" className={styles.claimBtn}>Claim 50% extra →</a>
        </div>
        <div className={styles.imageColumn}>
          <div className={styles.blobWrapper}>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" 
              alt="Team working together"
              className={styles.blobImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default SpecialOffer;