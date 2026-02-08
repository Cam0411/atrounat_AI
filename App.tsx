
import React, { useRef, useState, useEffect } from 'react';
import Header from './components/Header';
import FeaturedProject from './components/FeaturedProject';
import ProjectGallery from './components/ProjectGallery';
import FashionProjects from './components/FashionProjects';
import CaseStudies from './components/CaseStudies';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';
import AnimatedHeroText from './components/AnimatedHeroText';
import ContactModal from './components/ContactModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const projectsRef = useRef<HTMLDivElement>(null);
  const pricingRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Detect intersection in the middle 20% of the viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = [projectsRef, pricingRef, contactRef];
    sections.forEach(ref => {
      if (ref.current) {
        observer.observe(ref.current);
      }
    });

    return () => {
      sections.forEach(ref => {
        if (ref.current) {
          observer.unobserve(ref.current);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen text-gray-200 bg-transparent font-sans">
      <div className="relative">
        <Header onContactClick={() => setIsModalOpen(true)} activeSection={activeSection} />
        <main>
          {/* Hero Section is now fully contained within AnimatedHeroText */}
          <AnimatedHeroText /> 
          
          <div id="du-an" ref={projectsRef}>
            <FeaturedProject />
            <ProjectGallery />
            <FashionProjects />
            <CaseStudies />
          </div>

          <div id="bao-gia" ref={pricingRef}>
            <Pricing onContactClick={() => setIsModalOpen(true)} />
          </div>

          <div id="lien-he" ref={contactRef}>
            <CTA onOpenModal={() => setIsModalOpen(true)} />
          </div>
        </main>
        <Footer />
        <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </div>
    </div>
  );
};

export default App;