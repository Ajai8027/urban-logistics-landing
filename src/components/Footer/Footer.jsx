import React from 'react';
import styles from './Footer.module.css';

export default function Footer({ content }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandBlock}>
          <img src="/assets/brand_logo.svg" alt="Urban Logistics" width="240" height="60" />
          <p className={styles.tagline}>{content.tagline}</p>
        </div>

        <nav className={styles.nav} aria-label="Footer">
          <ul className={styles.list}>
            {content.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <p className={styles.copyright}>{content.copyright}</p>
      </div>
    </footer>
  );
}
