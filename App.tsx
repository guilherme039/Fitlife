
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import WorkoutGenerator from './components/WorkoutGenerator';
import VideoSection from './components/VideoSection';

const App: React.FC = () => {
  return (
    <div className="bg-black">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Pricing />
        <Gallery />
        <VideoSection />
        <Testimonials />
        <WorkoutGenerator />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;