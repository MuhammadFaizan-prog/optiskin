import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import WhyChoose from '@/components/WhyChoose';
import HowItWorks from '@/components/HowItWorks';
import Team from '@/components/Team';
import Pricing from '@/components/Pricing';
import Appointment from '@/components/Appointment';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import Blog from '@/components/Blog';
import SpecialOffers from '@/components/SpecialOffers';
import InstagramGallery from '@/components/InstagramGallery';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white">
        <Hero />
        <About />
        <Services />
        <WhyChoose />
        <HowItWorks />
        <Team />
        <Pricing />
        <Appointment />
        <Testimonials />
        <FAQ />
        <Blog />
        <SpecialOffers />
        <InstagramGallery />
      </main>
      <Footer />
    </>
  );
};

export default Index;
