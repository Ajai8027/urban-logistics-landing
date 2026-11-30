import React from 'react';
import styles from './ShipmentBrief.module.css';

export default function ShipmentBrief({ content }) {
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-heading">
      <div className={styles.container}>
        <div className={styles.panel}>
          <h2 id="contact-heading" className={styles.heading}>{content.heading}</h2>
          <p className={styles.body}>{content.body}</p>

          <div className={styles.actionRow}>
            <a className={styles.button} href={content.href} download={content.href.split('/').pop()}>
              {content.cta}
            </a>
            <p className={styles.note}>{content.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
