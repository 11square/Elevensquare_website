import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import ProductsShowcase from '../components/ProductsShowcase';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import WhatsAppFloat from '../components/WhatsAppFloat';
import useReveal from '../hooks/useReveal';

const HomePage = () => {
  useReveal();

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ProductsShowcase />
      <Services />
      <HowItWorks />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </>
  );
};

export default HomePage;
