import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import WhyChooseUs from '../components/WhyChooseUs';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import BookingForm from '../components/BookingForm';
import Contact from '../components/Contact';
import ConsultationModal from '../components/ConsultationModal';
import { api } from '../utils/api';

const Home = ({ onBookingNavTrigger, isConsultationOpen, setIsConsultationOpen }) => {
  const [content, setContent] = useState({});

  useEffect(() => {
    const fetchPageContent = async () => {
      try {
        const data = await api.get('/content');
        setContent(data);
      } catch (err) {
        console.warn('Unable to load dynamic page content from API, using component fallbacks.');
      }
    };
    fetchPageContent();
  }, []);

  const handleScrollToSection = (selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="home-page-container">
      {/* Hero Section */}
      <Hero 
        content={content.hero} 
        onCtaClick={() => handleScrollToSection('#booking')}
        onConsultationClick={() => setIsConsultationOpen(true)}
      />

      {/* About Clinic Section */}
      <About 
        content={content.about} 
        onLearnMoreClick={() => handleScrollToSection('#booking')}
      />

      {/* Services Grid Section */}
      <Services 
        services={content.services}
        onBookClick={() => handleScrollToSection('#booking')}
      />

      {/* Why Choose Us Perks Section */}
      <WhyChooseUs />



      {/* Smile Gallery Before/After Section */}
      <BeforeAfterSlider />

      {/* Patient Reviews Section */}
      <Testimonials />

      {/* Accordion FAQs Section */}
      <FAQ faqs={content.faqs} />

      {/* Booking Form Scheduler Section */}
      <BookingForm />

      {/* Contact Cards Section */}
      <Contact content={content.contact} />

      {/* Consultation Request Drawer */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />
    </div>
  );
};

export default Home;
