import React from 'react';
import styles from './Process.module.css';

export default function Process({ heading, steps }) {
  return (
    <section id="process" className={styles.process} aria-labelledby="process-heading">
      <div className={styles.container}>
        <h2 id="process-heading" className={styles.heading}>{heading}</h2>

        <ol className={styles.list}>
          {steps.map((step, index) => (
            <li key={step.title} className={styles.item}>
              <span className={styles.number} aria-hidden="true">{index + 1}</span>
              <div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
