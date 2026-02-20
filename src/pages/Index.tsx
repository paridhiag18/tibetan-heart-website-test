
import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import AboutUs from '../components/AboutUs';
import ProductShowcase from '../components/ProductShowcase';
import WhyChooseUs from '../components/WhyChooseUs';
import BlogPreview from '../components/BlogPreview';
import TeamSection from '../components/TeamSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroBanner />
        <ProductShowcase />
        <AboutUs />
        <WhyChooseUs />
        <TeamSection />
        <BlogPreview />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
