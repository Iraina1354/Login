import React from 'react';
import styles from './Card.module.css';

function Card({ icon, title, text, italicText }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrapper}>{icon}</div>
      <p className={styles.cardTitle}>{title}</p>
      <p className={styles.cardText}>
        {text}
        {italicText && <span className={styles.italicText}>{italicText}</span>}
      </p>
    </div>
  );
}

export default Card;