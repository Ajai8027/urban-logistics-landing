import React from 'react';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Services from './components/Services/Services.jsx';
import Process from './components/Process/Process.jsx';
import ShipmentBrief from './components/ShipmentBrief/ShipmentBrief.jsx';
import Footer from './components/Footer/Footer.jsx';
import content from './data/pageContent.json';
import styles from './App.module.css';

export default function App() {
  return (
    <>
      <a className={styles.skipLink} href="#main">Skip to main content</a>
      <Header brand={content.shortName} logo="/assets/brand_logo.svg" links={content.navigation} />

      <main id="main" className={styles.main} tabIndex={-1}>
        <Hero eyebrow={content.eyebrow} content={content.hero} />
        <Services
          eyebrow="Services"
          heading={content.servicesHeading}
          intro={content.servicesIntro}
          services={content.services}
        />
        <Process heading={content.processHeading} steps={content.process} />
        <ShipmentBrief content={content.contact} />
      </main>

      <Footer content={content.footer} />
    </>
  );
}
