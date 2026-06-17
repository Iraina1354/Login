import React from 'react';
import styles from './Benefits.module.css';

function Benefits() {
  return (
    <section className={styles.benefits}>
      <div className={styles.benefitsContent}>
        <div className={styles.textColumn}>
          <h2 className={styles.benefitsTitle}>
            Unicorn Staff make the headaches of online <br /><span className={styles.highlight}>business go away</span>, for good.
          </h2>
          <p className={styles.benefitsSubtext}>
            We find, vet, and place top-tier talent so you can focus on what matters.
          </p>
        </div>
        <div className={styles.cardColumn}>
          <div className={styles.talentCard}>
            <div className={styles.talentIcon}>🦄</div>
            <div className={styles.talentContent}>
              <p className={styles.talentTitle}>Exceptional Talent</p>
              <p className={styles.talentDescription}>
                Unicorn Staff make the headaches of online business go away, for good.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Benefits;