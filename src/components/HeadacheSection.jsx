import React from 'react';
import styles from './HeadacheSection.module.css';
import Card from './Card';
import { FolderIcon, SearchIcon, ClockIcon, BalanceIcon } from './Icons';

function HeadacheSection() {
  const cardsData = [
    {
      id: 1,
      icon: <FolderIcon />,
      title: '“I don’t know where to find good people.”',
      text: 'With a brilliant recruitment guidance tool.',
      italicText: 'Thank you for taking such good time. Starting'
    },
    {
      id: 2,
      icon: <SearchIcon />,
      title: '“I don’t know who can I trust.”',
      text: 'With a brilliant recruitment guidance tool.',
      italicText: 'Thank you for taking such good time. Starting'
    },
    {
      id: 3,
      icon: <ClockIcon />,
      title: '“Hiring takes so much time. I may as well just do it all myself.”',
      text: 'With a brilliant recruitment guidance tool.',
      italicText: 'Thank you for taking such good time. Starting'
    },
    {
      id: 4,
      icon: <BalanceIcon />,
      title: '“But if I keep working in the business, I’ll be working endless hours forever!”',
      text: 'With a brilliant recruitment guidance tool.',
      italicText: 'Thank you for taking such good time. Starting'
    }
  ];

  return (
    <section className={styles.headacheSection}>
      <div className={styles.cloud}>☁️</div>
      <div className={styles.headacheContent}>
        <h2 className={styles.headacheTitle}>
          We get it. It’s time to grow your team, <br />but hiring is such a <span className={styles.headacheHighlight}>headache!</span>
        </h2>
        <div className={styles.cardsGrid}>
          {cardsData.map((card) => (
            <Card
              key={card.id}
              icon={card.icon}
              title={card.title}
              text={card.text}
              italicText={card.italicText}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeadacheSection;