import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './Header.module.css';

export default function Header({ brand, logo, links }) {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a className={styles.brand} href="#main" aria-label={`${brand} home`}>
          <img src={logo} alt={brand} width="240" height="60" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={isOpen}
          aria-controls={menuId}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span>{isOpen ? 'Close' : 'Menu'}</span>
          <span className={styles.toggleIcon} aria-hidden="true">{isOpen ? '×' : '☰'}</span>
        </button>

        <nav id={menuId} className={`${styles.nav} ${isOpen ? styles.navOpen : ''}`} aria-label="Primary">
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsOpen(false)}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
