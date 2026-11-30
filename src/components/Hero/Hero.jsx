import React from 'react';
import styles from './Hero.module.css';

export default function Hero({ eyebrow, content }) {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.container}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h1 id="hero-heading" className={styles.heading}>{content.heading}</h1>
          <p className={styles.body}>{content.body}</p>
          <div className={styles.actions}>
            <a className={`${styles.button} ${styles.primary}`} href={content.primary.href}>
              {content.primary.label}
            </a>
            <a className={`${styles.button} ${styles.secondary}`} href={content.secondary.href}>
              {content.secondary.label}
            </a>
          </div>
        </div>

        <div className={styles.visual}>
          <img src={content.image} alt={content.imageAlt} width="1200" height="960" />
        </div>
      </div>
    </section>
  );
}
