import React from 'react';
import styles from './Services.module.css';

export default function Services({ eyebrow, heading, intro, services }) {
  return (
    <section id="services" className={styles.services} aria-labelledby="services-heading">
      <div className={styles.container}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2 id="services-heading" className={styles.heading}>{heading}</h2>
        <p className={styles.intro}>{intro}</p>

        <div className={styles.grid}>
          {services.map((service) => (
            <article key={service.id} className={styles.card}>
              <img className={styles.icon} src={service.icon} alt="" width="64" height="64" aria-hidden="true" />
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardBody}>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
