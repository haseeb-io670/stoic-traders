import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import FlyingPostersSection from './components/olg/usage';
import Products from './components/Products/Products';
import { DisappearingFeatures } from './components/About/About';
import Footer from './components/Footer/Footer';
import './index.css';

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <section id="home">
          <Hero />
        </section>
        <section id="gallery">
          <FlyingPostersSection />
        </section>
        <section id="products">
          <Products />
        </section>
        <section id="about">
          <DisappearingFeatures />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
