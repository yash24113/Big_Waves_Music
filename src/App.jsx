import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import SoundSection from './components/SoundSection';
import WhyBigWaves from './components/WhyBigWaves';
import Versatility from './components/Versatility';
import AudioShowcase from './components/AudioShowcase';
import LogoCloud from './components/LogoCloud';
import Testimonials from './components/Testimonials';
import ClientFeedback from './components/ClientFeedback';

import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <Features />

        <section id="core-services">
          <SoundSection />
        </section>

        <WhyBigWaves />
        <Versatility />

        <section id="jingle-showcase">
          <AudioShowcase />
        </section>

        <LogoCloud />

        <section id="testimonials">
          <Testimonials />
        </section>

        <ClientFeedback />


        <ScrollToTop />
      </main>
      <Footer />
    </div>
  );
}

export default App;
